<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\CrmProduct;

class CatalogPageController extends Controller
{
    public function __invoke(Request $request)
    {
        abort_unless(in_array($request->user()?->role, ['owner', 'sales', 'admin', 'gudang'], true), 403);

        $filters = $request->validate([
            'q' => ['nullable', 'string', 'max:150'],
            'brand' => ['nullable', 'string', 'max:150'],
            'kat' => ['nullable', 'string', 'max:150'],
            'jenis' => ['nullable', 'string', 'max:150'],
            'page' => ['sometimes', 'integer', 'min:1'],
        ]);

        $query = CrmProduct::query()->select(CrmProduct::FIELDS)->orderBy('position');

        foreach (['brand', 'kat', 'jenis'] as $name) {
            if (filled($filters[$name] ?? null)) {
                $query->where($name, $filters[$name]);
            }
        }

        if (filled($filters['q'] ?? null)) {
            $term = mb_strtolower(trim($filters['q']));
            $query->where(function ($query) use ($term) {
                foreach (['sku', 'nama', 'spek'] as $name) {
                    $query->orWhereRaw('INSTR(LOWER('.$name.'), ?) > 0', [$term]);
                }
            });
        }

        $page = $query->paginate(20, page: $filters['page'] ?? 1);

        return response()->json($page);
    }
}
