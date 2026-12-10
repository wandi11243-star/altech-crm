<?php

namespace App\Http\Controllers;

use App\Models\CrmProduct;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;

class CatalogPageController extends Controller
{
    public function __invoke(Request $request)
    {
        $this->authorizeCatalog($request);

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
            $this->filterTerm($query, $filters['q']);
        }

        $page = $query->paginate(20, page: $filters['page'] ?? 1);

        return response()->json($page);
    }

    public function lookup(Request $request)
    {
        $this->authorizeCatalog($request);

        $filters = $request->validate([
            'sku' => ['required_without:q', 'prohibits:q', 'string', 'max:150'],
            'q' => ['required_without:sku', 'prohibits:sku', 'string', 'min:2', 'max:150'],
        ]);

        $query = CrmProduct::query()->select(CrmProduct::FIELDS);
        if (isset($filters['sku'])) {
            $sku = strtoupper(trim($filters['sku']));
            $product = $query->where('sku', $sku)->first();

            return response()->json(['data' => $product]);
        }

        $this->filterTerm($query, $filters['q']);

        return response()->json(['data' => $query->orderBy('position')->limit(10)->get()]);
    }

    private function authorizeCatalog(Request $request): void
    {
        abort_unless(in_array($request->user()?->role, ['owner', 'sales', 'admin', 'gudang'], true), 403);
    }

    private function filterTerm(Builder $query, string $input): void
    {
        $term = mb_strtolower(trim($input));
        $query->where(function (Builder $query) use ($term) {
            foreach (['sku', 'nama', 'spek'] as $name) {
                $query->orWhereRaw('INSTR(LOWER('.$name.'), ?) > 0', [$term]);
            }
        });
    }
}
