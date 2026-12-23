<?php

namespace App\Http\Controllers;

use App\Models\CrmCustomer;
use App\Models\CrmInvoice;
use App\Models\CrmOrder;
use App\Models\CrmPayment;
use App\Support\Access;
use App\Support\FollowUp;
use Carbon\CarbonImmutable;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

/**
 * Bahan badge menu dan reminder dashboard. Daftar dibatasi karena
 * dashboard hanya menampilkan sekitar 10 reminder.
 */
class AlertController extends Controller
{
    private const LIMIT = 10;

    public function __invoke(Request $request)
    {
        $user = $request->user();
        abort_unless($user?->crm_id, 403);
        $role = $user->role;
        $counts = [];

        if (Access::can($user, 'followup')) {
            $due = FollowUp::due(FollowUp::board($user));
            $counts['followup_due'] = $due->count();
            $counts['followup_late'] = $due->where('late', '>', 0)->count();
        }
        $counts['unread'] = DB::table('crm_notifications')->where('user_id', $user->id)->whereNull('read_at')->count();

        $invoices = collect();
        if (in_array($role, ['owner', 'admin', 'sales'], true)) {
            $invoices = CrmInvoice::query()
                ->where('sisa', '>', 0)
                ->where('jto', '<=', CarbonImmutable::today()->addDays(3)->toDateString())
                ->when($role === 'sales', fn ($q) => $q->whereIn('cust', CrmCustomer::query()->where('pic', $user->crm_id)->select('id')))
                ->orderBy('position')->limit(self::LIMIT)->get();
        }

        $orders = collect();
        $status = ['owner' => 'baru', 'admin' => 'disetujui'][$role] ?? null;
        if ($status) {
            $counts['orders_'.$status] = CrmOrder::query()->where('status', $status)->count();
            // Yang terbaru diambil, urutannya tetap dari lama ke baru.
            $orders = CrmOrder::query()->with('items')->where('status', $status)
                ->orderByDesc('position')->limit(self::LIMIT)->get()->reverse()->values();
        }

        $payments = collect();
        if (in_array($role, ['owner', 'admin'], true)) {
            $counts['payments_pending'] = CrmPayment::query()->where('status', 'pending')->count();
            $payments = CrmPayment::query()->where('status', 'pending')->orderBy('position')->limit(self::LIMIT)->get();
        }

        // Uang tunai yang ditagih sales saat kunjungan dan belum diverifikasi.
        $visitCash = 0;
        if ($role === 'sales') {
            $visitCash = (int) CrmPayment::query()
                ->where('status', 'pending')->where('metode', 'cash')->where('diterima', $user->crm_id)
                ->get()->filter(fn (CrmPayment $p) => ! empty($p->details['visit']))->sum('jumlah');
        }

        $names = CrmCustomer::query()
            ->whereIn('id', $invoices->pluck('cust')->merge($orders->pluck('cust'))->merge($payments->pluck('cust')))
            ->pluck('nama', 'id');

        return response()->json([
            'counts' => (object) $counts,
            'invoices' => $invoices->map(fn (CrmInvoice $i) => [
                'cust_nama' => $names->get($i->cust),
                'sisa' => (int) $i->sisa,
                'jto' => $i->jto,
                'giro' => $i->giro,
            ]),
            'orders' => $orders->map(fn (CrmOrder $o) => [
                'id' => $o->id,
                'no' => $o->no,
                'cust_nama' => $names->get($o->cust),
                'total' => $o->total(),
                'approval' => $o->details['approval'] ?? [],
            ]),
            'payments' => $payments->map(fn (CrmPayment $p) => [
                'cust_nama' => $names->get($p->cust),
                'jumlah' => (int) $p->jumlah,
                'metode' => $p->metode,
            ]),
            'visit_cash' => $visitCash,
        ]);
    }
}
