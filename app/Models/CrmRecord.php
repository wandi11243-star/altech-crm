<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * Tabel CRM bergaya dokumen: kolom yang dicari/difilter disimpan terindeks,
 * sisanya masuk kolom JSON `details` agar bentuk data prototipe tidak berubah.
 */
abstract class CrmRecord extends Model
{
    public $incrementing = false;

    public $timestamps = false;

    protected $keyType = 'string';

    protected $casts = ['details' => 'array'];

    /** @return list<string> */
    abstract public static function columns(): array;

    public static function normalizeRow(array $row): array
    {
        return $row;
    }

    public function toRecord(bool $withDetails = true): array
    {
        $record = array_intersect_key($this->getAttributes(), array_flip(static::columns()));
        $record = static::castRecord($record);

        return $withDetails ? array_replace($this->details ?? [], $record) : $record;
    }

    public static function castRecord(array $record): array
    {
        return $record;
    }

    public static function snapshot(): array
    {
        return static::query()->orderBy('position')->get()->map(fn (self $r) => $r->toRecord())->all();
    }

    /** Ganti seluruh isi tabel (seeder & migrasi). Dari aplikasi gunakan applyChanges. */
    public static function replaceAll(array $records): void
    {
        $existing = static::query()->get()->keyBy('id');
        $insert = [];

        foreach (array_values($records) as $position => $record) {
            $current = $existing->pull($record['id']);

            if ($current) {
                static::updateIfChanged($current, $record, $position);
            } else {
                $insert[] = static::toRow($record, $position);
            }
        }

        foreach ($existing->keys()->chunk(200) as $removed) {
            static::query()->whereIn('id', $removed)->delete();
        }
        foreach (array_chunk($insert, 50) as $batch) {
            static::query()->insert($batch);
        }
    }

    /** Hanya menyentuh data yang disebut; sisanya tetap utuh. Data baru ditaruh paling atas. */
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

        $existing = static::query()->whereIn('id', $ids)->get()->keyBy('id');
        $top = 0;
        foreach ($put as $record) {
            $current = $existing->get($record['id']);

            if ($current) {
                static::updateIfChanged($current, $record, (int) $current->position);
            } else {
                static::query()->insert(static::toRow($record, $top++));
            }
        }
    }

    private static function toRow(array $record, int $position): array
    {
        $columns = array_flip(static::columns());
        $row = static::normalizeRow(array_intersect_key($record, $columns) + array_fill_keys(static::columns(), null));
        $row['position'] = $position;
        $row['details'] = json_encode(array_diff_key($record, $columns), JSON_THROW_ON_ERROR);

        return $row;
    }

    private static function updateIfChanged(self $current, array $record, int $position): void
    {
        $row = static::toRow($record, $position);
        $same = array_diff_key($current->getAttributes(), ['details' => true]) == array_diff_key($row, ['details' => true])
            && $current->details == array_diff_key($record, array_flip(static::columns()));

        if (! $same) {
            static::query()->whereKey($row['id'])->update($row);
        }
    }
}
