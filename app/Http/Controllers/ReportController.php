<?php

namespace App\Http\Controllers;

use App\Models\CrmCustomer;
use App\Models\CrmInvoice;
use App\Models\CrmOrder;
use App\Models\CrmPayment;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;

/**
 * Angka ringkasan dihitung di database, jadi browser hanya menerima
 * angka yang ditampilkan. Omzet = DPP order yang sudah dikirim/selesai.
 */
class ReportController extends Controller
{
    private const SHIPPED = ['dikirim', 'selesai'];

    private const BRANDS = ['Hisense', 'Philips', 'Siemens'];

    public function dashboard(Request $request)
    {
        $user = $request->user();
        abort_unless($user?->crm_id && in_array($user->role, ['owner', 'admin', 'sales'], true), 403);
        $mine = $user->role === 'sales' ? $user->crm_id : null;
        $today = CarbonImmutable::today();
        [$from, $until] = $this->monthRange($today);

        $orders = fn (): Builder => CrmOrder::query()->when($mine, fn ($q) => $q->where('sales', $mine));
        $piutang = fn (): Builder => CrmInvoice::query()->where('sisa', '>', 0)
            ->when($mine, fn ($q) => $q->whereIn('cust', CrmCustomer::query()->where('pic', $mine)->select('id')));

        $result = [
            'omzet_month' => (int) $this->sales()
                ->when($mine, fn ($q) => $q->where('crm_orders.sales', $mine))
                ->where('crm_orders.tgl', '>=', $from)->where('crm_orders.tgl', '<', $until)
                ->selectRaw('SUM(crm_order_items.q * crm_order_items.h) AS total')->value('total'),
            'piutang' => [
                'sum' => (int) $piutang()->sum('sisa'),
                'over_count' => $piutang()->where('jto', '<', $today->toDateString())->count(),
            ],
            'recent_orders' => $this->recentOrders($orders()),
        ];

        if (! $mine) {
            $brands = $this->brandTotals($from, $until);
            $result += [
                'orders_baru' => $orders()->where('status', 'baru')->count(),
                'orders_disetujui' => $orders()->where('status', 'disetujui')->count(),
                'prospek' => CrmCustomer::query()->where('status', 'prospek')->count(),
                'payments_pending' => CrmPayment::query()->where('status', 'pending')->count(),
                'brands' => $brands,
            ];
        }

        return response()->json($result);
    }

    public function finance(Request $request)
    {
        $user = $request->user();
        abort_unless($user?->crm_id && in_array($user->role, ['owner', 'admin'], true), 403);

        $today = CarbonImmutable::today();
        $months = collect(range(5, 0))->map(fn (int $back) => $today->startOfMonth()->subMonths($back)->format('Y-m'));
        $since = $months->first().'-01';
        [$from, $until] = $this->monthRange($today);

        $omzet = $this->perMonth($this->sales()->where('crm_orders.tgl', '>=', $since)
            ->groupBy('crm_orders.tgl')
            ->selectRaw('crm_orders.tgl AS tgl, SUM(crm_order_items.q * crm_order_items.h) AS total')
            ->toBase()->get());
        $cash = $this->perMonth(CrmPayment::query()->where('status', 'verified')->where('tgl', '>=', $since)
            ->groupBy('tgl')->selectRaw('tgl, SUM(jumlah) AS total')->toBase()->get());

        $topCustomers = $this->sales()->groupBy('crm_orders.cust')
            ->selectRaw('crm_orders.cust AS cust, SUM(crm_order_items.q * crm_order_items.h) AS total')
            ->orderByDesc('total')->limit(6)->toBase()->get();
        $recent = CrmPayment::query()->orderByDesc('tgl')->orderBy('position')->limit(8)->get();
        $names = CrmCustomer::query()
            ->whereIn('id', $topCustomers->pluck('cust')->merge($recent->pluck('cust')))
            ->pluck('nama', 'id');

        return response()->json([
            'months' => $months->map(fn (string $ym) => [
                'ym' => $ym,
                'omzet' => $omzet->get($ym, 0),
                'kas' => $cash->get($ym, 0),
            ]),
            'ppn_month' => $this->outputTax($from, $until),
            'piutang' => (int) CrmInvoice::query()->sum('sisa'),
            'brands' => $this->brandTotals(),
            'methods' => CrmPayment::query()->where('status', 'verified')->groupBy('metode')
                ->selectRaw('metode, SUM(jumlah) AS total')->orderByDesc('total')->toBase()->get()
                ->map(fn ($row) => ['metode' => $row->metode ?? '-', 'total' => (int) $row->total]),
            'top_customers' => $topCustomers->filter(fn ($row) => $row->total > 0)->values()
                ->map(fn ($row) => ['nama' => $names->get($row->cust, '-'), 'total' => (int) $row->total]),
            'recent_payments' => $recent->map(fn (CrmPayment $payment) => [
                'cust_nama' => $names->get($payment->cust),
                'tgl' => $payment->tgl,
                'metode' => $payment->metode,
                'status' => $payment->status,
                'jumlah' => (int) $payment->jumlah,
            ]),
        ]);
    }

    /** Item dari order yang sudah dikirim atau selesai. */
    private function sales(): Builder
    {
        return CrmOrder::query()
            ->join('crm_order_items', 'crm_order_items.order_id', '=', 'crm_orders.id')
            ->whereIn('crm_orders.status', self::SHIPPED);
    }

    private function monthRange(CarbonImmutable $day): array
    {
        $start = $day->startOfMonth();

        return [$start->toDateString(), $start->addMonth()->toDateString()];
    }

    private function perMonth(Collection $rows): Collection
    {
        return $rows->groupBy(fn ($row) => substr($row->tgl, 0, 7))
            ->map(fn (Collection $group) => (int) $group->sum('total'));
    }

    private function brandTotals(?string $from = null, ?string $until = null): array
    {
        $totals = $this->sales()
            ->when($from, fn ($q) => $q->where('crm_orders.tgl', '>=', $from)->where('crm_orders.tgl', '<', $until))
            ->groupBy('crm_order_items.brand')
            ->selectRaw('crm_order_items.brand AS brand, SUM(crm_order_items.q * crm_order_items.h) AS total')
            ->toBase()->get()->pluck('total', 'brand');

        return array_map(fn (string $brand) => ['brand' => $brand, 'total' => (int) $totals->get($brand, 0)], self::BRANDS);
    }

    /** PPN dibulatkan per order, sama seperti faktur. */
    private function outputTax(string $from, string $until): int
    {
        return (int) $this->sales()->where('crm_orders.ppn', true)
            ->where('crm_orders.tgl', '>=', $from)->where('crm_orders.tgl', '<', $until)
            ->groupBy('crm_orders.id', 'crm_orders.ppnRate')
            ->selectRaw('crm_orders.ppnRate AS rate, SUM(crm_order_items.q * crm_order_items.h) AS subtotal')
            ->toBase()->get()
            ->sum(fn ($row) => round($row->subtotal * ($row->rate ?: 11) / 100));
    }

    private function recentOrders(Builder $query): Collection
    {
        $orders = $query->with('items')->orderByDesc('tgl')->orderBy('position')->limit(8)->get();
        $names = CrmCustomer::query()->whereIn('id', $orders->pluck('cust'))->pluck('nama', 'id');

        return $orders->map(function (CrmOrder $order) use ($names) {
            $subtotal = (int) $order->items->sum(fn ($item) => $item->q * $item->h);
            $tax = $order->ppn ? (int) round($subtotal * ($order->ppnRate ?: 11) / 100) : 0;

            return [
                'id' => $order->id,
                'no' => $order->no,
                'cust_nama' => $names->get($order->cust),
                'sales' => $order->sales,
                'proyek' => $order->proyek,
                'status' => $order->status,
                'total' => $subtotal + $tax,
            ];
        });
    }
}
