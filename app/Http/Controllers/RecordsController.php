<?php

namespace App\Http\Controllers;

use App\Support\Access;
use App\Models\CrmInvoice;
use App\Models\CrmOrder;
use App\Models\CrmPayment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

/**
 * Order, invoice, dan pembayaran sesuai kebutuhan layar yang sedang dibuka.
 * Hasilnya selalu utuh: setiap invoice disertai order dan seluruh pembayarannya,
 * karena sisa tagihan di browser dihitung dari pembayaran tersebut.
 */
class RecordsController extends Controller
{
    private const RUNNING = ['baru', 'disetujui', 'surat_jalan', 'dikirim'];

    /** Layar yang membaca order, invoice, dan pembayaran. */
    public const PAGES = ['dash', 'pelanggan', 'kunjungan', 'penawaran', 'penjualan', 'katalog', 'stok', 'garansi', 'suratjalan', 'gudang', 'pengantaran', 'piutang', 'verifikasi'];

    public function __invoke(Request $request)
    {
        Access::authorize($request->user(), self::PAGES);

        $wanted = $request->validate([
            'active' => ['sometimes', 'boolean'],
            'orders' => ['sometimes', 'array', 'max:200'],
            'orders.*' => ['string', 'max:64'],
            'invoices' => ['sometimes', 'array', 'max:200'],
            'invoices.*' => ['string', 'max:64'],
            'payments' => ['sometimes', 'array', 'max:200'],
            'payments.*' => ['string', 'max:64'],
            'customer' => ['sometimes', 'string', 'max:64'],
            'visit' => ['sometimes', 'string', 'max:64'],
            'since' => ['sometimes', 'date_format:Y-m-d'],
        ]);

        return DB::transaction(function () use ($wanted) {
            $orderIds = collect($wanted['orders'] ?? []);
            $invoiceIds = collect($wanted['invoices'] ?? []);
            $paymentIds = collect($wanted['payments'] ?? []);

            // Pekerjaan berjalan: order belum selesai, tagihan terbuka, pembayaran menunggu verifikasi.
            if (! empty($wanted['active'])) {
                $orderIds = $orderIds->merge(CrmOrder::query()->whereIn('status', self::RUNNING)->pluck('id'));
                $invoiceIds = $invoiceIds->merge(CrmInvoice::query()->where('sisa', '>', 0)->pluck('id'));
                $paymentIds = $paymentIds->merge(CrmPayment::query()->where('status', 'pending')->pluck('id'));
            }
            if (isset($wanted['customer'])) {
                $orderIds = $orderIds->merge(CrmOrder::query()->where('cust', $wanted['customer'])->pluck('id'));
                $invoiceIds = $invoiceIds->merge(CrmInvoice::query()->where('cust', $wanted['customer'])->pluck('id'));
                $paymentIds = $paymentIds->merge(CrmPayment::query()->where('cust', $wanted['customer'])->pluck('id'));
            }
            if (isset($wanted['visit'])) {
                $paymentIds = $paymentIds->merge(CrmPayment::query()->where('details->visit', $wanted['visit'])->pluck('id'));
            }
            if (isset($wanted['since'])) {
                $paymentIds = $paymentIds->merge(CrmPayment::query()->where('tgl', '>=', $wanted['since'])->pluck('id'));
            }

            $paymentIds = $paymentIds->unique()->values();
            $invoiceIds = $invoiceIds
                ->merge(CrmPayment::query()->whereIn('id', $paymentIds)->whereNotNull('inv')->pluck('inv'))
                ->merge(CrmInvoice::query()->whereIn('order', $orderIds->unique()->values())->pluck('id'))
                ->unique()->values();

            $invoices = CrmInvoice::query()->whereIn('id', $invoiceIds)->orderBy('position')->get();
            $payments = CrmPayment::query()->whereIn('id', $paymentIds)->orWhereIn('inv', $invoiceIds)->orderBy('position')->get();
            $orders = CrmOrder::query()->with('items')
                ->whereIn('id', $orderIds->merge($invoices->pluck('order'))->filter()->unique()->values())
                ->orderBy('position')->get();

            return response()->json([
                'orders' => $orders->map(fn (CrmOrder $order) => $order->toRecord(true)),
                'invoices' => $invoices->map(fn (CrmInvoice $invoice) => $invoice->toRecord()),
                'payments' => $payments->map(fn (CrmPayment $payment) => $payment->toRecord()),
            ]);
        });
    }
}
