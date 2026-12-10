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

    /** Sisa dan status selalu diturunkan dari pembayaran yang sudah diverifikasi. */
    public static function recalculate(?array $ids = null): void
    {
        $paid = CrmPayment::query()->where('status', 'verified')->whereNotNull('inv')
            ->when($ids !== null, fn ($query) => $query->whereIn('inv', $ids))
            ->groupBy('inv')->selectRaw('inv, SUM(jumlah) AS total')->toBase()->pluck('total', 'inv');
        $invoices = static::query()->when($ids !== null, fn ($query) => $query->whereIn('id', $ids));

        foreach ($invoices->get(['id', 'jumlah', 'sisa', 'status']) as $invoice) {
            $amount = (int) $paid->get($invoice->id, 0);
            $sisa = max(0, (int) $invoice->jumlah - $amount);
            $status = $sisa === 0 ? 'lunas' : ($amount > 0 ? 'sebagian' : 'belum');

            if ((int) $invoice->sisa !== $sisa || $invoice->status !== $status) {
                static::query()->whereKey($invoice->id)->update(['sisa' => $sisa, 'status' => $status]);
            }
        }
    }

    public static function normalizeRow(array $row): array
    {
        $row['jumlah'] ??= 0;
        $row['sisa'] ??= 0;
        $row['status'] ??= 'belum';

        return $row;
    }
}
