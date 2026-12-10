<?php

namespace App\Http\Controllers;

use App\Models\CrmCustomer;
use App\Models\CrmInvoice;
use App\Models\CrmOrder;
use App\Models\CrmPayment;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

/**
 * Hitungan untuk Target & Bonus dan Analisa Bisnis. Server hanya mengirim
 * hasil agregat; nama produk, pelanggan, dan penawaran digabung di browser.
 */
class AnalysisController extends Controller
{
    private const BRANDS = ['Hisense', 'Philips', 'Siemens'];

    private const SUBTOTAL = 'SUM(crm_order_items.q * crm_order_items.h) AS total';

    public function performance(Request $request)
    {
        $user = $request->user();
        abort_unless($user?->crm_id && in_array($user->role, ['owner', 'sales'], true), 403);

        return response()->json([
            'reps' => (object) $this->reps($user->role === 'sales' ? [$user->crm_id] : $this->salesIds()),
        ]);
    }

    public function analysis(Request $request)
    {
        $user = $request->user();
        abort_unless($user?->crm_id && $user->role === 'owner', 403);
        $section = $request->validate([
            'section' => ['required', 'in:rekomendasi,brand,sku,pelanggan,tim'],
        ])['section'];

        return response()->json(match ($section) {
            'rekomendasi' => $this->recommendations(),
            'brand' => $this->brands(),
            'sku' => $this->skus(),
            'pelanggan' => ['customers' => (object) $this->customerStats()],
            'tim' => ['lead_days' => $this->leadDays()],
        });
    }

    private function salesIds(): array
    {
        return User::query()->where('role', 'sales')->whereNotNull('crm_id')->pluck('crm_id')->all();
    }

    /** Omzet, penagihan, dan jumlah pelanggan per sales. */
    private function reps(array $ids): array
    {
        $start = CarbonImmutable::today()->startOfMonth();
        $from = $start->toDateString();
        $until = $start->addMonth()->toDateString();
        $month = fn ($query, string $column) => $query->where($column, '>=', $from)->where($column, '<', $until);

        $sales = fn () => CrmOrder::shippedItems()->whereIn('crm_orders.sales', $ids);
        $omzet = fn ($query) => $query->groupBy('crm_orders.sales')
            ->selectRaw('crm_orders.sales AS id, '.self::SUBTOTAL)->toBase()->get()->pluck('total', 'id');
        $omzetAll = $omzet($sales());
        $omzetMonth = $omzet($month($sales(), 'crm_orders.tgl'));
        $brandMonth = $month($sales(), 'crm_orders.tgl')
            ->groupBy('crm_orders.sales', 'crm_order_items.brand')
            ->selectRaw('crm_orders.sales AS id, crm_order_items.brand AS brand, '.self::SUBTOTAL)
            ->toBase()->get()->groupBy('id');

        // Penagihan dihitung untuk sales yang menjadi PIC pelanggan.
        $payments = fn () => CrmPayment::query()
            ->join('crm_customers', 'crm_customers.id', '=', 'crm_payments.cust')
            ->where('crm_payments.status', 'verified')
            ->whereIn('crm_customers.pic', $ids);
        $collected = fn ($query) => $query->groupBy('crm_customers.pic')
            ->selectRaw('crm_customers.pic AS id, SUM(crm_payments.jumlah) AS total')->toBase()->get()->pluck('total', 'id');
        $collectedAll = $collected($payments());
        $collectedMonth = $collected($month($payments(), 'crm_payments.tgl'));

        $customers = CrmCustomer::query()->whereIn('pic', $ids)->groupBy('pic')
            ->selectRaw('pic, COUNT(*) AS total')->toBase()->get()->pluck('total', 'pic');

        $reps = [];
        foreach ($ids as $id) {
            $reps[$id] = [
                'omzet_month' => (int) $omzetMonth->get($id, 0),
                'omzet_all' => (int) $omzetAll->get($id, 0),
                'collected_month' => (int) $collectedMonth->get($id, 0),
                'collected_all' => (int) $collectedAll->get($id, 0),
                'customers' => (int) $customers->get($id, 0),
                'brands_month' => (object) $brandMonth->get($id, collect())
                    ->mapWithKeys(fn ($row) => [$row->brand => (int) $row->total])->all(),
            ];
        }

        return $reps;
    }

    /** Jumlah unit per produk untuk order dengan status tertentu. */
    private function unitsByProduct(array $statuses): Collection
    {
        return DB::table('crm_order_items')
            ->join('crm_orders', 'crm_orders.id', '=', 'crm_order_items.order_id')
            ->whereIn('crm_orders.status', $statuses)
            ->whereNotNull('crm_order_items.pid')
            ->groupBy('crm_order_items.pid')
            ->selectRaw('crm_order_items.pid AS pid, SUM(crm_order_items.q) AS total')
            ->get()->mapWithKeys(fn ($row) => [$row->pid => (int) $row->total]);
    }

    private function recommendations(): array
    {
        return [
            'overdue' => CrmInvoice::query()
                ->where('sisa', '>', 0)
                ->where('jto', '<', CarbonImmutable::today()->toDateString())
                ->orderBy('position')->get()
                ->map(fn (CrmInvoice $i) => ['cust' => $i->cust, 'sisa' => (int) $i->sisa, 'jto' => $i->jto, 'giro' => $i->giro]),
            'sold' => (object) $this->unitsByProduct(['dikirim', 'selesai'])->all(),
            'reserved' => (object) $this->unitsByProduct(['disetujui', 'surat_jalan'])->all(),
            'ordered' => DB::table('crm_order_items')->whereNotNull('pid')->distinct()->pluck('pid'),
            'reps' => (object) $this->reps($this->salesIds()),
        ];
    }

    private function brands(): array
    {
        $grouped = fn (string ...$columns) => CrmOrder::shippedItems()
            ->groupBy(...$columns)
            ->selectRaw(implode(', ', $columns).', '.self::SUBTOTAL.', SUM(crm_order_items.q * crm_order_items.list) AS pricelist')
            ->orderByDesc('total')->toBase()->get();
        $brands = $grouped('crm_order_items.brand');

        return [
            'brands' => $brands->map(fn ($row) => ['brand' => $row->brand, 'total' => (int) $row->total]),
            'categories' => $grouped('crm_order_items.brand', 'crm_order_items.kat')->take(12)
                ->map(fn ($row) => ['brand' => $row->brand, 'kat' => $row->kat, 'total' => (int) $row->total]),
            'discounts' => (object) $brands->whereIn('brand', self::BRANDS)
                ->mapWithKeys(fn ($row) => [$row->brand => ['list' => (int) $row->pricelist, 'net' => (int) $row->total]])->all(),
        ];
    }

    private function skus(): array
    {
        return [
            'top' => CrmOrder::shippedItems()
                ->groupBy('crm_order_items.sku', 'crm_order_items.n')
                ->selectRaw('crm_order_items.sku AS sku, crm_order_items.n AS n, '.self::SUBTOTAL)
                ->orderByDesc('total')->limit(10)->toBase()->get()
                ->map(fn ($row) => ['sku' => $row->sku, 'n' => $row->n, 'total' => (int) $row->total]),
            'sold' => (object) $this->unitsByProduct(['dikirim', 'selesai'])->all(),
        ];
    }

    private function customerStats(): array
    {
        $omzet = CrmOrder::shippedItems()->groupBy('crm_orders.cust')
            ->selectRaw('crm_orders.cust AS cust, '.self::SUBTOTAL)->toBase()->get()->pluck('total', 'cust');
        $orders = CrmOrder::query()->groupBy('cust')->selectRaw('cust, COUNT(*) AS total')->toBase()->get()->pluck('total', 'cust');
        $unpaid = CrmInvoice::query()->where('sisa', '>', 0)->groupBy('cust')
            ->selectRaw('cust, SUM(sisa) AS total, MIN(jto) AS oldest')->toBase()->get()->keyBy('cust');
        $today = CarbonImmutable::today()->toDateString();

        return CrmCustomer::query()->where('status', 'aktif')->pluck('id')->mapWithKeys(fn (string $id) => [$id => [
            'omzet' => (int) $omzet->get($id, 0),
            'orders' => (int) $orders->get($id, 0),
            'piutang' => (int) ($unpaid->get($id)->total ?? 0),
            'overdue' => ($oldest = $unpaid->get($id)?->oldest) !== null && $oldest < $today,
        ]])->all();
    }

    /** Rata-rata hari dari tanggal order sampai tanggal surat jalan, untuk order selesai. */
    private function leadDays(): ?float
    {
        // Surat jalan masih tersimpan di dokumen modul lama.
        $payload = DB::table('crm_demo_states')->where('id', 1)->value('payload');
        $shipped = collect(json_decode($payload ?? '{}', true)['sjs'] ?? [])->pluck('tgl', 'id');

        $days = CrmOrder::query()->where('status', 'selesai')->get(['tgl', 'details'])
            ->map(function (CrmOrder $order) use ($shipped) {
                $date = $shipped->get($order->details['sjId'] ?? '');

                return $date ? max(0, CarbonImmutable::parse($order->tgl)->diffInDays(CarbonImmutable::parse($date), false)) : null;
            })
            ->filter(fn ($value) => $value !== null);

        return $days->isEmpty() ? null : (float) $days->avg();
    }
}
