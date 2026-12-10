<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CrmOrder extends Model
{
    public const COLUMNS = ['id', 'no', 'cust', 'sales', 'tgl', 'status', 'bayar', 'proyek', 'ppn', 'ppnRate'];

    public const ITEM_COLUMNS = ['pid', 'sku', 'n', 'brand', 'kat', 'q', 'list', 'd', 'h'];

    public $incrementing = false;

    public $timestamps = false;

    protected $keyType = 'string';

    protected $casts = ['details' => 'array', 'ppn' => 'boolean', 'ppnRate' => 'integer'];

    public function items(): HasMany
    {
        return $this->hasMany(CrmOrderItem::class, 'order_id')->orderBy('position');
    }

    /** Item dari order yang sudah dikirim atau selesai (dasar omzet). */
    public static function shippedItems(): Builder
    {
        return static::query()
            ->join('crm_order_items', 'crm_order_items.order_id', '=', 'crm_orders.id')
            ->whereIn('crm_orders.status', ['dikirim', 'selesai']);
    }

    /** Total termasuk PPN; butuh relasi items. */
    public function total(): int
    {
        $subtotal = (int) $this->items->sum(fn (CrmOrderItem $item) => $item->q * $item->h);

        return $subtotal + ($this->ppn ? (int) round($subtotal * ($this->ppnRate ?: 11) / 100) : 0);
    }

    public static function snapshot(): array
    {
        return static::query()->with('items')->orderBy('position')->get()->map(fn (self $order) => $order->toRecord(true))->all();
    }

    public function toRecord(bool $full): array
    {
        $record = array_intersect_key($this->getAttributes(), array_flip(self::COLUMNS));
        $record['ppn'] = (bool) $this->ppn;
        $record['items'] = $this->items->map(fn (CrmOrderItem $item) => $item->toRecord())->all();

        return $full ? array_replace($this->details ?? [], $record) : $record;
    }

    /** Ganti seluruh isi tabel (seeder & migrasi). Dari aplikasi gunakan applyChanges. */
    public static function replaceOrders(array $orders): void
    {
        $existing = static::query()->with('items')->get()->keyBy('id');

        foreach (array_values($orders) as $position => $order) {
            static::write($order, $position, $existing->pull($order['id']));
        }

        foreach ($existing->keys()->chunk(200) as $removed) {
            static::query()->whereIn('id', $removed)->delete();
        }
    }

    /** Hanya menyentuh order yang disebut; sisanya tetap utuh. Order baru ditaruh paling atas. */
    public static function applyChanges(array $put, array $remove): void
    {
        if ($remove) {
            static::query()->whereIn('id', $remove)->delete();
        }

        $ids = array_column($put, 'id');
        $added = count($put) - static::query()->whereIn('id', $ids)->count();
        if ($added > 0) {
            static::query()->increment('position', $added);
        }

        $existing = static::query()->with('items')->whereIn('id', $ids)->get()->keyBy('id');
        $top = 0;
        foreach ($put as $order) {
            $current = $existing->get($order['id']);
            static::write($order, $current ? (int) $current->position : $top++, $current);
        }
    }

    private static function write(array $order, int $position, ?self $current): void
    {
        $columns = array_flip(self::COLUMNS);
        $row = array_intersect_key($order, $columns);
        $row += ['proyek' => null, 'ppnRate' => null];
        $row['ppn'] = (int) ! empty($order['ppn']);
        $row['position'] = $position;
        $details = array_diff_key($order, $columns, ['items' => true]);
        $row['details'] = json_encode($details, JSON_THROW_ON_ERROR);
        $items = array_values($order['items'] ?? []);

        if ($current) {
            $same = array_diff_key($current->getAttributes(), ['details' => true]) == array_diff_key($row, ['details' => true])
                && $current->details == $details
                && $current->items->map(fn ($i) => $i->toRecord())->all() == array_map(fn ($i) => CrmOrderItem::normalize($i), $items);
            if ($same) {
                return;
            }
            static::query()->whereKey($row['id'])->update($row);
            CrmOrderItem::query()->where('order_id', $row['id'])->delete();
        } else {
            static::query()->insert($row);
        }

        $rows = [];
        foreach ($items as $index => $item) {
            $rows[] = ['order_id' => $row['id'], 'position' => $index] + CrmOrderItem::normalize($item);
        }
        foreach (array_chunk($rows, 100) as $batch) {
            CrmOrderItem::query()->insert($batch);
        }
    }
}
