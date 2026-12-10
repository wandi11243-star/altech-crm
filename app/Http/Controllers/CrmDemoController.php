<?php

namespace App\Http\Controllers;

use App\Models\CrmCustomer;
use App\Models\CrmProduct;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class CrmDemoController extends Controller
{
    public function show()
    {
        return view('crm');
    }

    public function load(Request $request)
    {
        if (! $request->user()) {
            return response()->json(['state' => null]);
        }

        [$row, $state] = DB::transaction(function () {
            $row = DB::table('crm_demo_states')->sharedLock()->find(1);
            abort_unless($row, 503, 'Jalankan php artisan db:seed.');
            $state = json_decode($row->payload, true, flags: JSON_THROW_ON_ERROR);
            $state['products'] = CrmProduct::query()->orderBy('position')->get(CrmProduct::FIELDS)->toArray();

            $state['customers'] = CrmCustomer::snapshot();

            return [$row, $state];
        });

        return response()->json([
            'state' => $state,
            'version' => $row->version,
            'me' => [
                'id' => $request->user()->crm_id,
                'nama' => $request->user()->name,
                'role' => $request->user()->role,
            ],
        ]);
    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            'username' => ['required', 'string', 'max:100'],
            'password' => ['required', 'string', 'max:255'],
        ]);

        if (! Auth::attempt($credentials)) {
            return response()->json(['message' => 'Username atau password salah.'], 422);
        }

        $request->session()->regenerate();

        return response()->noContent();
    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->noContent();
    }

    public function save(Request $request)
    {
        abort_unless($request->user()?->crm_id, 401);

        $data = $request->validate([
            'version' => ['required', 'integer', 'min:0'],
            'state' => ['required', 'array'],
            'state.customers' => ['sometimes', 'array', 'list'],
            'state.customers.*.id' => ['required', 'string', 'max:64', 'distinct:ignore_case'],
            'state.customers.*.nama' => ['required', 'string', 'max:255'],
            'state.customers.*.status' => ['required', 'in:aktif,prospek,nonaktif'],
            'state.customers.*.pic' => ['nullable', 'string', 'max:64'],
            'state.customers.*.kontak' => ['nullable', 'string', 'max:255'],
            'state.customers.*.tipe' => ['nullable', 'string', 'max:255'],
            'state.customers.*.area' => ['nullable', 'string', 'max:255'],
            'state.customers.*.grup' => ['nullable', 'string', 'max:255'],
            'state.customers.*.limit' => ['nullable', 'integer', 'min:0'],
            'state.customers.*.top' => ['nullable', 'integer', 'between:0,2147483647'],
            'state.products' => ['sometimes', 'array', 'list'],
            'state.products.*.id' => ['required', 'string', 'max:64', 'distinct:ignore_case'],
            'state.products.*.sku' => ['required', 'string', 'max:150', 'distinct:ignore_case'],
            'state.products.*.nama' => ['required', 'string', 'max:255'],
            'state.products.*.brand' => ['required', 'string', 'max:150'],
            'state.products.*.kat' => ['present', 'nullable', 'string', 'max:150'],
            'state.products.*.jenis' => ['present', 'nullable', 'string', 'max:150'],
            'state.products.*.satuan' => ['required', 'string', 'max:64'],
            'state.products.*.spek' => ['nullable', 'string', 'max:16000'],
            'state.products.*.harga' => ['required', 'integer', 'min:0'],
            'state.products.*.stok' => ['required', 'integer', 'between:-2147483648,2147483647'],
            'state.products.*.min' => ['required', 'integer', 'between:0,2147483647'],
        ]);
        $state = $request->input('state');
        $products = $state['products'] ?? null;
        $customers = $state['customers'] ?? null;
        unset($state['products'], $state['customers']);
        $state['me'] = null;
        $state['users'] = DB::table('users')->whereNotNull('crm_id')
            ->get(['crm_id as id', 'username as user', 'name as nama', 'role'])->all();

        DB::transaction(function () use ($data, $state, $products, $customers) {
            $updated = DB::table('crm_demo_states')
                ->where('id', 1)
                ->where('version', $data['version'])
                ->update([
                    'payload' => json_encode($state, JSON_THROW_ON_ERROR),
                    'version' => $data['version'] + 1,
                ]);

            abort_unless($updated, 409, 'Data demo sudah berubah. Muat ulang halaman.');
            if ($products !== null) {
                CrmProduct::replaceCatalog($products);
            }
            if ($customers !== null) {
                CrmCustomer::replaceCustomers($customers);
            }
        });

        return response()->json(['version' => $data['version'] + 1]);
    }
}
