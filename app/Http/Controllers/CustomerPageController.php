<?php

namespace App\Http\Controllers;

use App\Models\CrmCustomer;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;

class CustomerPageController extends Controller
{
    public function __invoke(Request $request)
    {
        $user = $request->user();
        abort_unless($user?->crm_id && in_array($user->role, ['owner', 'admin', 'sales'], true), 403);

        $filters = $request->validate([
            'q' => ['nullable', 'string', 'max:150'],
            'page' => ['sometimes', 'integer', 'min:1'],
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

        return response()->json($query->paginate(20, page: $filters['page'] ?? 1));
    }
}
