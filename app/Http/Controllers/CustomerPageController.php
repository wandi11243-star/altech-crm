<?php

namespace App\Http\Controllers;

use App\Support\Access;
use App\Models\CrmCustomer;
use Illuminate\Database\Eloquent\Builder;
use App\Support\FollowUp;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class CustomerPageController extends Controller
{
    public function __invoke(Request $request)
    {
        $user = $request->user();
        Access::authorize($user, 'pelanggan');

        $filters = $request->validate([
            'q' => ['nullable', 'string', 'max:150'],
            'page' => ['sometimes', 'integer', 'min:1'],
            'tier' => ['nullable', Rule::in([...array_keys(FollowUp::TIERS), 'none'])],
        ]);

        $query = CrmCustomer::query()->select(CrmCustomer::CARD_FIELDS)->orderBy('position');
        if ($user->role === 'sales') {
            $query->where('pic', $user->crm_id);
        }
        if (filled($filters['q'] ?? null)) {
            $term = mb_strtolower(trim($filters['q']));
            $query->where(function (Builder $query) use ($term) {
                foreach (['nama', 'tipe', 'area', 'kontak'] as $field) {
                    $query->orWhereRaw('INSTR(LOWER('.$field.'), ?) > 0', [$term]);
                }
            });
        }

        if (($filters['tier'] ?? null) === 'none') {
            $query->whereNotIn('id', DB::table('crm_follow_states')->whereNotNull('tier')->select('cust'));
        } elseif (filled($filters['tier'] ?? null)) {
            $query->whereIn('id', DB::table('crm_follow_states')->where('tier', $filters['tier'])->select('cust'));
        }

        $page = $query->paginate(20, page: $filters['page'] ?? 1);
        $tiers = DB::table('crm_follow_states')->whereIn('cust', $page->pluck('id'))->pluck('tier', 'cust');
        $page->each(fn (CrmCustomer $c) => $c->setAttribute('tier', $tiers->get($c->id)));

        return response()->json($page);
    }
}
