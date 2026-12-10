<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CrmOrderItem extends Model
{
    public $timestamps = false;

    public static function normalize(array $item): array
    {
        $row = array_intersect_key($item, array_flip(CrmOrder::ITEM_COLUMNS));
        $row += ['sku' => '', 'n' => '', 'brand' => '', 'kat' => null];
        foreach (['q', 'list', 'd', 'h'] as $number) {
            $row[$number] = $row[$number] ?? 0;
        }

        return array_replace(array_flip(CrmOrder::ITEM_COLUMNS), $row);
    }

    public function toRecord(): array
    {
        return array_intersect_key($this->getAttributes(), array_flip(CrmOrder::ITEM_COLUMNS));
    }
}
