<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CrmProduct extends Model
{
    public const FIELDS = ['id', 'sku', 'nama', 'brand', 'kat', 'jenis', 'spek', 'satuan', 'harga', 'stok', 'min'];

    public $incrementing = false;

    public $timestamps = false;

    protected $keyType = 'string';

    protected $casts = ['harga' => 'integer', 'stok' => 'integer', 'min' => 'integer', 'position' => 'integer'];

    public static function replaceCatalog(array $products): void
    {
        $existing = static::query()->get()->keyBy('id');
        $insert = [];

        foreach (array_values($products) as $position => $product) {
            $row = array_intersect_key($product, array_flip(self::FIELDS));
            $row['spek'] ??= '';
            $row['kat'] ??= '';
            $row['jenis'] ??= '';
            $row['position'] = $position;
            $current = $existing->pull($row['id']);
            if (! $current) {
                $insert[] = $row;
            } elseif ($current->getAttributes() != $row) {
                static::query()->whereKey($row['id'])->update($row);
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
