<?php

namespace App\Models;

class CrmPayment extends CrmRecord
{
    protected $table = 'crm_payments';

    public static function columns(): array
    {
        return ['id', 'cust', 'inv', 'tgl', 'jumlah', 'metode', 'diterima', 'status', 'verifiedBy'];
    }

    public static function castRecord(array $record): array
    {
        $record['jumlah'] = (int) $record['jumlah'];
        if ($record['verifiedBy'] === null) {
            unset($record['verifiedBy']);
        }
        if ($record['inv'] === null) {
            unset($record['inv']);
        }

        return $record;
    }

    public static function normalizeRow(array $row): array
    {
        $row['jumlah'] ??= 0;
        $row['status'] ??= 'pending';

        return $row;
    }
}
