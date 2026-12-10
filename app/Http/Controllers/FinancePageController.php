<?php

namespace App\Http\Controllers;

use App\Models\CrmCustomer;
use App\Models\CrmInvoice;
use App\Models\CrmOrder;
use App\Models\CrmPayment;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;

class FinancePageController extends Controller
{
    public function invoices(Request $request)
    {
        $user = $request->user();
        abort_unless($user?->crm_id && in_array($user->role, ['owner', 'admin', 'sales'], true), 403);
        $filters = $request->validate([
            'section' => ['required', 'in:open,closed'],
            'page' => ['sometimes', 'integer', 'min:1'],
        ]);

        $scope = function () use ($user): Builder {
            $query = CrmInvoice::query();
            if ($user->role === 'sales') {
                $query->whereIn('cust', CrmCustomer::query()->where('pic', $user->crm_id)->select('id'));
            }

            return $query;
        };

        $open = $filters['section'] === 'open';
        $query = $scope();
        $open ? $query->where('sisa', '>', 0)->orderBy('jto') : $query->where('sisa', '<=', 0)->orderByDesc('jto');
        $page = $query->paginate(20, page: $filters['page'] ?? 1);

        $rows = $page->getCollection();
        $customers = CrmCustomer::query()->whereIn('id', $rows->pluck('cust'))->get(['id', 'nama', 'pic'])->keyBy('id');
        $orders = CrmOrder::query()->whereIn('id', $rows->pluck('order')->filter())->get()->keyBy('id');
        $pending = CrmPayment::query()->where('status', 'pending')->whereIn('inv', $rows->pluck('id'))->pluck('inv')->flip();
        $page->setCollection($rows->map(function (CrmInvoice $invoice) use ($customers, $orders, $pending) {
            $order = $orders->get($invoice->order);

            return $invoice->toRecord() + [
                'cust_nama' => $customers->get($invoice->cust)?->nama,
                'pic' => $customers->get($invoice->cust)?->pic,
                'order_no' => $order?->no,
                'faktur' => $order?->details['faktur'] ?? null,
                'pending' => $pending->has($invoice->id),
            ];
        }));

        $result = $page->toArray();
        if ($open && ($filters['page'] ?? 1) == 1) {
            $result['summary'] = $this->invoiceSummary($scope);
        }

        return response()->json($result);
    }

    private function invoiceSummary(callable $scope): array
    {
        $today = CarbonImmutable::today();
        $bucket = fn (?int $from, ?int $to) => $scope()->where('sisa', '>', 0)
            ->when($from !== null, fn ($q) => $q->where('jto', '<=', $today->subDays($from)->toDateString()))
            ->when($to !== null, fn ($q) => $q->where('jto', '>=', $today->subDays($to)->toDateString()));
        $stat = fn (Builder $q) => ['count' => (clone $q)->count(), 'sum' => (int) (clone $q)->sum('sisa')];

        return [
            'total' => $stat($scope()->where('sisa', '>', 0)),
            'over' => $stat($scope()->where('sisa', '>', 0)->where('jto', '<', $today->toDateString())),
            'giro' => ['sum' => (int) $scope()->where('sisa', '>', 0)->whereNotNull('giro')->sum('sisa')],
            'soon' => $scope()->where('sisa', '>', 0)->whereBetween('jto', [$today->toDateString(), $today->addDays(3)->toDateString()])->count(),
            'aging' => [
                $stat($scope()->where('sisa', '>', 0)->where('jto', '>=', $today->toDateString())),
                $stat($bucket(1, 30)),
                $stat($bucket(31, 60)),
                $stat($scope()->where('sisa', '>', 0)->where('jto', '<', $today->subDays(60)->toDateString())),
            ],
        ];
    }

    public function payments(Request $request)
    {
        $user = $request->user();
        abort_unless($user?->crm_id && in_array($user->role, ['owner', 'admin'], true), 403);
        $filters = $request->validate([
            'status' => ['required', 'in:pending,verified'],
            'page' => ['sometimes', 'integer', 'min:1'],
        ]);

        $query = CrmPayment::query()->where('status', $filters['status']);
        $filters['status'] === 'pending' ? $query->orderBy('tgl') : $query->orderByDesc('tgl');
        $page = $query->paginate(20, page: $filters['page'] ?? 1);

        $rows = $page->getCollection();
        $customers = CrmCustomer::query()->whereIn('id', $rows->pluck('cust'))->pluck('nama', 'id');
        $invoices = CrmInvoice::query()->whereIn('id', $rows->pluck('inv')->filter())->pluck('order', 'id');
        $orders = CrmOrder::query()->whereIn('id', $invoices->filter()->values())->get()->keyBy('id');
        $page->setCollection($rows->map(function (CrmPayment $payment) use ($customers, $invoices, $orders) {
            $order = $orders->get($invoices->get($payment->inv));

            return $payment->toRecord() + [
                'cust_nama' => $customers->get($payment->cust),
                'untuk' => $payment->inv ? ($order?->details['faktur'] ?? 'Pelunasan') : 'Order cash/COD',
            ];
        }));

        $result = $page->toArray();
        if (($filters['page'] ?? 1) == 1 && $filters['status'] === 'pending') {
            $monthStart = CarbonImmutable::today()->startOfMonth();
            $pending = CrmPayment::query()->where('status', 'pending');
            $result['summary'] = [
                'pending_count' => (clone $pending)->count(),
                'pending_sum' => (int) (clone $pending)->sum('jumlah'),
                'kas_month' => (int) CrmPayment::query()->where('status', 'verified')
                    ->where('tgl', '>=', $monthStart->toDateString())
                    ->where('tgl', '<', $monthStart->addMonth()->toDateString())->sum('jumlah'),
            ];
        }

        return response()->json($result);
    }
}
