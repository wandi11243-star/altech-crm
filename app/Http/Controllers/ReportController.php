<?php

namespace App\Http\Controllers;

use App\Support\Access;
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
    private const BRANDS = ['Hisense', 'Philips', 'Siemens'];

    public function dashboard(Request $request)
    {
        $user = $request->user();
        Access::authorize($user, 'dash');
        abort_unless(in_array($user->role, ['owner', 'admin', 'sales'], true), 403);
        $mine = $user->role === 'sales' ? $user->crm_id : null;
        $today = CarbonImmutable::today();
        [$from, $until] = $this->monthRange($today);

        $orders = fn (): Builder => CrmOrder::query()->when($mine, fn ($q) => $q->where('sales', $mine));
        $piutang = fn (): Builder => CrmInvoice::query()->where('sisa', '>', 0)
            ->when($mine, fn ($q) => $q->whereIn('cust', CrmCustomer::query()->where('pic', $mine)->select('id')));

        $result = [
            'omzet_month' => (int) CrmOrder::shippedItems()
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

    /** Omzet (DPP order terkirim/selesai) untuk grafik Dashboard: 30 hari, 12 bulan, atau 5 tahun terakhir. */
    public function omzet(Request $request)
    {
        $user = $request->user();
        Access::authorize($user, 'dash');
        abort_unless(in_array($user->role, ['owner', 'admin', 'sales'], true), 403);
        $range = $request->validate(['range' => ['required', 'in:terkini,bulan,tahun']])['range'];
        $mine = $user->role === 'sales' ? $user->crm_id : null;
        $today = CarbonImmutable::today();

        [$buckets, $since, $key] = match ($range) {
            'terkini' => [collect(range(29, 0))->map(fn (int $back) => $today->subDays($back)->toDateString()), $today->subDays(29), 10],
            'bulan' => [collect(range(11, 0))->map(fn (int $back) => $today->startOfMonth()->subMonths($back)->format('Y-m')), $today->startOfMonth()->subMonths(11), 7],
            'tahun' => [collect(range(4, 0))->map(fn (int $back) => (string) ($today->year - $back)), $today->startOfYear()->subYears(4), 4],
        };

        $totals = CrmOrder::shippedItems()
            ->when($mine, fn ($q) => $q->where('crm_orders.sales', $mine))
            ->where('crm_orders.tgl', '>=', $since->toDateString())
            ->where('crm_orders.tgl', '<=', $today->toDateString())
            ->groupBy('crm_orders.tgl')
            ->selectRaw('crm_orders.tgl AS tgl, SUM(crm_order_items.q * crm_order_items.h) AS total')
            ->toBase()->get()
            ->groupBy(fn ($row) => substr((string) $row->tgl, 0, $key))
            ->map(fn (Collection $group) => (int) $group->sum('total'));

        return response()->json([
            'range' => $range,
            'points' => $buckets->map(fn (string $bucket) => ['key' => $bucket, 'total' => $totals->get($bucket, 0)])->values(),
        ]);
    }

    public function finance(Request $request)
    {
        $user = $request->user();
        Access::authorize($user, 'keuangan');

        $today = CarbonImmutable::today();
        $months = collect(range(5, 0))->map(fn (int $back) => $today->startOfMonth()->subMonths($back)->format('Y-m'));
        $since = $months->first().'-01';
        [$from, $until] = $this->monthRange($today);

        $omzet = $this->perMonth(CrmOrder::shippedItems()->where('crm_orders.tgl', '>=', $since)
            ->groupBy('crm_orders.tgl')
            ->selectRaw('crm_orders.tgl AS tgl, SUM(crm_order_items.q * crm_order_items.h) AS total')
            ->toBase()->get());
        $cash = $this->perMonth(CrmPayment::query()->where('status', 'verified')->where('tgl', '>=', $since)
            ->groupBy('tgl')->selectRaw('tgl, SUM(jumlah) AS total')->toBase()->get());

        $topCustomers = CrmOrder::shippedItems()->groupBy('crm_orders.cust')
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
        $totals = CrmOrder::shippedItems()
            ->when($from, fn ($q) => $q->where('crm_orders.tgl', '>=', $from)->where('crm_orders.tgl', '<', $until))
            ->groupBy('crm_order_items.brand')
            ->selectRaw('crm_order_items.brand AS brand, SUM(crm_order_items.q * crm_order_items.h) AS total')
            ->toBase()->get()->pluck('total', 'brand');

        return array_map(fn (string $brand) => ['brand' => $brand, 'total' => (int) $totals->get($brand, 0)], self::BRANDS);
    }

    /** PPN dibulatkan per order, sama seperti faktur. */
    private function outputTax(string $from, string $until): int
    {
        return (int) CrmOrder::shippedItems()->where('crm_orders.ppn', true)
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

        return $orders->map(fn (CrmOrder $order) => [
            'id' => $order->id,
            'no' => $order->no,
            'cust_nama' => $names->get($order->cust),
            'sales' => $order->sales,
            'proyek' => $order->proyek,
            'status' => $order->status,
            'total' => $order->total(),
        ]);
    }
}
