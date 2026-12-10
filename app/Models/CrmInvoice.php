<?php

namespace App\Models;

class CrmInvoice extends CrmRecord
{
    protected $table = 'crm_invoices';

    public static function columns(): array
    {
        return ['id', 'order', 'cust', 'jumlah', 'sisa', 'jto', 'giro', 'status'];
    }

    public static function castRecord(array $record): array
    {
        $record['jumlah'] = (int) $record['jumlah'];
        $record['sisa'] = (int) $record['sisa'];

        return $record;
    }

    public static function normalizeRow(array $row): array
    {
        $row['jumlah'] ??= 0;
        $row['sisa'] ??= 0;
        $row['status'] ??= 'belum';

        return $row;
    }
}
