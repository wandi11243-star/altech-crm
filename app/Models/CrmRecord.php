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

    public static function replaceAll(array $records): void
    {
        $existing = static::query()->get()->keyBy('id');
        $columns = array_flip(static::columns());
        $insert = [];

        foreach (array_values($records) as $position => $record) {
            $row = static::normalizeRow(array_intersect_key($record, $columns) + array_fill_keys(static::columns(), null));
            $row['position'] = $position;
            $details = array_diff_key($record, $columns);
            $row['details'] = json_encode($details, JSON_THROW_ON_ERROR);
            $current = $existing->pull($row['id']);

            if (! $current) {
                $insert[] = $row;
            } else {
                $same = array_diff_key($current->getAttributes(), ['details' => true]) == array_diff_key($row, ['details' => true])
                    && $current->details == $details;
                if (! $same) {
                    static::query()->whereKey($row['id'])->update($row);
                }
            }
        }

        foreach ($existing->keys()->chunk(200) as $removed) {
            static::query()->whereIn('id', $removed)->delete();
        }
        foreach (array_chunk($insert, 50) as $batch) {
            static::query()->insert($batch);
        }
    }
}
