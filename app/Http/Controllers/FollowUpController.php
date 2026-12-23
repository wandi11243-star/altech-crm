<?php

namespace App\Http\Controllers;

use App\Models\CrmCustomer;
use App\Support\Access;
use App\Support\FollowUp;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class FollowUpController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        Access::authorize($user, 'followup');
        $board = FollowUp::board($user);

        return response()->json([
            'days' => FollowUp::intervals(),
            'due' => FollowUp::due($board),
            'customers' => $board->values(),
            'recommendations' => FollowUp::recommendations($board),
            'team' => $user->role === 'sales' ? null : FollowUp::team($board),
        ]);
    }

    /** Check-in lewat WhatsApp, telepon, atau email. */
    public function store(Request $request)
    {
        $user = $request->user();
        Access::authorize($user, 'followup', 'edit');
        $data = $request->validate([
            'cust' => ['required', 'string', 'max:64'],
            'method' => ['required', Rule::in(FollowUp::REMOTE_METHODS)],
            'result' => ['required', Rule::in(FollowUp::RESULTS)],
            'note' => ['nullable', 'string', 'max:2000'],
            'next_on' => ['nullable', 'date_format:Y-m-d', 'after:today', 'before:+1 year'],
        ], ['next_on.after' => 'Tanggal janji harus setelah hari ini.', 'result.required' => 'Pilih hasil follow-up.']);
        $customer = $this->customer($request, $data['cust']);

        FollowUp::record($customer->id, $user->crm_id, $data['method'], $data['result'], $data['note'] ?? null, $data['next_on'] ?? null);

        return response()->json($this->detail($customer), 201);
    }

    public function show(Request $request, string $cust)
    {
        Access::authorize($request->user(), ['followup', 'pelanggan']);

        return response()->json($this->detail($this->customer($request, $cust)));
    }

    public function tier(Request $request, string $cust)
    {
        $user = $request->user();
        Access::authorize($user, ['followup', 'pelanggan'], 'edit');
        $data = $request->validate([
            'tier' => ['required', Rule::in(array_keys(FollowUp::TIERS))],
            'reason' => ['nullable', 'string', 'max:255'],
        ]);
        $customer = $this->customer($request, $cust);
        FollowUp::setTier($customer->id, $data['tier'], $data['reason'] ?? null, $user->crm_id);

        return response()->json($this->detail($customer));
    }

    /** Pelanggan sales lain dijawab 404 supaya keberadaannya tidak terbuka. */
    private function customer(Request $request, string $id): CrmCustomer
    {
        return FollowUp::customersFor($request->user())->whereKey($id)->firstOr(fn () => abort(404, 'Pelanggan tidak ditemukan.'));
    }

    private function detail(CrmCustomer $customer): array
    {
        return [
            'days' => FollowUp::intervals(),
            'tier' => DB::table('crm_follow_states')->where('cust', $customer->id)->value('tier'),
            'history' => DB::table('crm_follow_ups')->where('cust', $customer->id)->orderByDesc('at')->orderByDesc('id')->limit(50)
                ->get(['sales', 'method', 'result', 'note', 'next_on', 'at', 'visit_id']),
            'tiers' => DB::table('crm_tier_logs')->where('cust', $customer->id)->orderByDesc('id')->limit(20)
                ->get(['from', 'to', 'reason', 'by', 'at']),
        ];
    }
}
