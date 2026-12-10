<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CrmCustomer extends Model
{
    public const CARD_FIELDS = ['id', 'nama', 'tipe', 'area', 'status', 'grup', 'limit', 'top'];

    public $incrementing = false;

    public $timestamps = false;

    protected $keyType = 'string';

    protected $casts = ['details' => 'array', 'limit' => 'integer', 'top' => 'integer'];

    public static function snapshot(): array
    {
        return static::query()->orderBy('position')->get()->map(function (self $customer) {
            $record = $customer->getAttributes();
            unset($record['position'], $record['details']);

            return array_replace($customer->details, $record, ['limit' => $customer->limit, 'top' => $customer->top]);
        })->all();
    }

    public static function replaceCustomers(array $customers): void
    {
        $existing = static::query()->get()->keyBy('id');
        $fields = array_flip([...self::CARD_FIELDS, 'pic', 'kontak']);
        $insert = [];

        foreach (array_values($customers) as $position => $customer) {
            $row = array_intersect_key($customer, $fields);
            $row += ['pic' => null, 'kontak' => null, 'tipe' => null, 'area' => null, 'grup' => null, 'limit' => 0, 'top' => 0];
            $row['limit'] ??= 0;
            $row['top'] ??= 0;
            $row['position'] = $position;
            $row['details'] = json_encode(array_diff_key($customer, $fields), JSON_THROW_ON_ERROR);
            $current = $existing->pull($row['id']);

            if (! $current) {
                $insert[] = $row;
            } elseif ($current->getAttributes() != $row) {
                $unchangedFields = array_diff_key($current->getAttributes(), ['details' => true]);
                if ($unchangedFields != array_diff_key($row, ['details' => true])
                    || $current->details != json_decode($row['details'], true, flags: JSON_THROW_ON_ERROR)) {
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
