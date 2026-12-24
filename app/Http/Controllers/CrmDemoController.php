<?php

namespace App\Http\Controllers;

use App\Models\CrmCustomer;
use App\Models\CrmInvoice;
use App\Models\CrmPayment;
use App\Models\CrmOrder;
use App\Models\CrmProduct;
use App\Support\Access;
use App\Support\FollowUp;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class CrmDemoController extends Controller
{
    /** Bagian dokumen data dan halaman yang boleh mengubahnya (level edit di salah satunya). */
    private const KEY_PAGES = [
        'settings' => ['pengaturan'],
        'vehicles' => ['pengaturan', 'suratjalan', 'gudang', 'pengantaran'],
        'targets' => ['target', 'pengaturan'],
        'promos' => ['promo'],
        'kats' => ['katalog'],
        'brands' => ['katalog'],
        'quotes' => ['penawaran', 'penjualan'],
        'sjs' => ['suratjalan', 'gudang', 'pengantaran', 'penjualan'],
        'units' => ['stok', 'gudang', 'pengantaran', 'garansi'],
        'moves' => ['stok', 'katalog', 'gudang'],
        'grns' => ['stok'],
        'claims' => ['garansi'],
        'visits' => ['kunjungan', 'penjualan'],
        'plans' => ['kunjungan'],
    ];

    /** Bagian yang hanya dikirim ke peran yang boleh melihat halamannya. */
    private const PRIVATE_KEYS = [
        'claims' => ['garansi'],
        'grns' => ['stok'],
        'moves' => ['stok', 'katalog', 'gudang'],
        'targets' => ['target', 'pengaturan'],
    ];

    /** Penomoran dan data yang diisi server sendiri; tidak perlu izin halaman. */
    private const FREE_KEYS = ['seq', 'me', 'users'];

    private const RECORD_PAGES = [
        'orders' => ['penjualan', 'suratjalan', 'gudang', 'pengantaran', 'kunjungan', 'penawaran'],
        'invoices' => ['pengantaran', 'piutang', 'kunjungan', 'verifikasi'],
        'payments' => ['piutang', 'verifikasi', 'pengantaran', 'kunjungan'],
    ];

    public function show()
    {
        return view('crm');
    }

    public function load(Request $request)
    {
        if (! $request->user()) {
            return response()->json(['state' => null]);
        }

        [$row, $state] = DB::transaction(function () use ($request) {
            $row = DB::table('crm_demo_states')->sharedLock()->find(1);
            abort_unless($row, 503, 'Jalankan php artisan db:seed.');
            $state = json_decode($row->payload, true, flags: JSON_THROW_ON_ERROR);
            $state['products'] = CrmProduct::query()->orderBy('position')->get(CrmProduct::FIELDS)->toArray();

            $state['customers'] = CrmCustomer::snapshot();
            foreach (self::PRIVATE_KEYS as $key => $pages) {
                if (! Access::can($request->user(), $pages)) {
                    $state[$key] = [];
                }
            }
            // Order, invoice, dan pembayaran tidak ikut di sini; diambil lewat /demo/records.

            return [$row, $state];
        });

        return response()->json([
            'state' => $state,
            'version' => $row->version,
            'nonaktif' => DB::table('users')->whereNotNull('disabled_at')->pluck('crm_id'),
            'me' => [
                'id' => $request->user()->crm_id,
                'nama' => $request->user()->name,
                'role' => $request->user()->role,
                'access' => Access::of($request->user()),
            ],
        ]);
    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            'username' => ['required', 'string', 'max:100'],
            'password' => ['required', 'string', 'max:255'],
        ]);

        // Akun nonaktif ditolak dengan pesan yang sama supaya tidak membocorkan akun mana yang ada.
        if (! Auth::attempt($credentials + ['disabled_at' => null])) {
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
            // Daftar utuh dari tab versi lama ditolak supaya tidak ada perubahan yang hilang diam-diam.
            'state.orders' => ['prohibited'],
            'state.invoices' => ['prohibited'],
            'state.payments' => ['prohibited'],
            'changes' => ['sometimes', 'array'],
            'changes.orders.remove' => ['sometimes', 'array', 'list'],
            'changes.orders.remove.*' => ['required', 'string', 'max:64'],
            'changes.invoices.remove' => ['sometimes', 'array', 'list'],
            'changes.invoices.remove.*' => ['required', 'string', 'max:64'],
            'changes.payments.remove' => ['sometimes', 'array', 'list'],
            'changes.payments.remove.*' => ['required', 'string', 'max:64'],
            'changes.orders.put' => ['sometimes', 'array', 'list'],
            'changes.orders.put.*.id' => ['required', 'string', 'max:64', 'distinct:ignore_case'],
            'changes.orders.put.*.no' => ['required', 'string', 'max:64', 'distinct:ignore_case'],
            'changes.orders.put.*.cust' => ['required', 'string', 'max:64'],
            'changes.orders.put.*.sales' => ['nullable', 'string', 'max:64'],
            'changes.orders.put.*.tgl' => ['required', 'date_format:Y-m-d'],
            'changes.orders.put.*.status' => ['required', 'in:baru,disetujui,surat_jalan,dikirim,selesai,batal'],
            'changes.orders.put.*.bayar' => ['nullable', 'string', 'max:32'],
            'changes.orders.put.*.proyek' => ['nullable', 'string', 'max:255'],
            'changes.orders.put.*.ppnRate' => ['nullable', 'integer', 'between:0,100'],
            'changes.orders.put.*.items' => ['required', 'array', 'list'],
            'changes.orders.put.*.items.*.sku' => ['nullable', 'string', 'max:150'],
            'changes.orders.put.*.items.*.q' => ['required', 'integer', 'between:0,2147483647'],
            'changes.orders.put.*.items.*.list' => ['nullable', 'integer', 'min:0'],
            'changes.orders.put.*.items.*.d' => ['nullable', 'numeric', 'between:0,100'],
            'changes.orders.put.*.items.*.h' => ['required', 'integer', 'min:0'],
            'changes.invoices.put' => ['sometimes', 'array', 'list'],
            'changes.invoices.put.*.id' => ['required', 'string', 'max:64', 'distinct:ignore_case'],
            'changes.invoices.put.*.cust' => ['required', 'string', 'max:64'],
            'changes.invoices.put.*.order' => ['nullable', 'string', 'max:64'],
            'changes.invoices.put.*.jumlah' => ['required', 'integer', 'min:0'],
            'changes.invoices.put.*.sisa' => ['required', 'integer', 'min:0'],
            'changes.invoices.put.*.jto' => ['nullable', 'date_format:Y-m-d'],
            'changes.invoices.put.*.giro' => ['nullable', 'date_format:Y-m-d'],
            'changes.invoices.put.*.status' => ['required', 'in:belum,sebagian,lunas'],
            'changes.payments.put' => ['sometimes', 'array', 'list'],
            'changes.payments.put.*.id' => ['required', 'string', 'max:64', 'distinct:ignore_case'],
            'changes.payments.put.*.cust' => ['required', 'string', 'max:64'],
            'changes.payments.put.*.inv' => ['nullable', 'string', 'max:64'],
            'changes.payments.put.*.tgl' => ['required', 'date_format:Y-m-d'],
            'changes.payments.put.*.jumlah' => ['required', 'integer', 'min:0'],
            'changes.payments.put.*.metode' => ['nullable', 'string', 'max:64'],
            'changes.payments.put.*.diterima' => ['nullable', 'string', 'max:64'],
            'changes.payments.put.*.status' => ['required', 'in:pending,verified'],
            'changes.payments.put.*.verifiedBy' => ['nullable', 'string', 'max:64'],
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
        ], ['prohibited' => 'Aplikasi sudah diperbarui. Muat ulang halaman.']);
        $state = $request->input('state');
        $products = $state['products'] ?? null;
        $customers = $state['customers'] ?? null;
        $changes = $request->input('changes') ?? [];
        unset($state['products'], $state['customers'], $state['orders'], $state['invoices'], $state['payments']);
        $state['me'] = null;
        $state['users'] = DB::table('users')->whereNotNull('crm_id')
            ->get(['crm_id as id', 'username as user', 'name as nama', 'role'])->all();

        $user = $request->user();
        DB::transaction(function () use ($data, $state, $products, $customers, $changes, $user) {
            $row = DB::table('crm_demo_states')->lockForUpdate()->find(1);
            abort_unless($row && (int) $row->version === (int) $data['version'], 409, 'Data demo sudah berubah. Muat ulang halaman.');
            $stored = json_decode($row->payload, true, flags: JSON_THROW_ON_ERROR);

            // Data yang tidak dikirim ke peran ini tetap memakai isi yang tersimpan.
            foreach (self::PRIVATE_KEYS as $key => $pages) {
                if (! Access::can($user, $pages)) {
                    $state[$key] = $stored[$key] ?? [];
                }
            }
            $this->authorizeChanges($user, $stored, $state, $products, $customers, $changes);

            DB::table('crm_demo_states')->where('id', 1)->update([
                'payload' => json_encode($state, JSON_THROW_ON_ERROR),
                'version' => $data['version'] + 1,
            ]);
            if ($products !== null) {
                CrmProduct::replaceCatalog($products);
            }
            if ($customers !== null) {
                CrmCustomer::replaceCustomers($customers);
            }
            $this->applyRecordChanges($changes);
            FollowUp::syncVisits($state['visits'] ?? [], $stored['visits'] ?? []);
        });

        return response()->json(['version' => $data['version'] + 1]);
    }

    /** Tolak bila ada bagian yang berubah tanpa hak ubah di halaman pemiliknya. */
    private function authorizeChanges($user, array $stored, array $state, ?array $products, ?array $customers, array $changes): void
    {
        $needed = [];
        foreach (array_unique(array_merge(array_keys($stored), array_keys($state))) as $key) {
            if (! in_array($key, self::FREE_KEYS, true) && ($stored[$key] ?? null) != ($state[$key] ?? null)) {
                $needed[] = self::KEY_PAGES[$key] ?? ['pengaturan'];
            }
        }
        if ($customers !== null) {
            $needed[] = ['pelanggan', 'penjualan', 'kunjungan'];
        }
        foreach (self::RECORD_PAGES as $type => $pages) {
            if (! empty($changes[$type]['put']) || ! empty($changes[$type]['remove'])) {
                $needed[] = $pages;
            }
        }
        if ($products !== null) {
            $needed[] = ['katalog', 'stok', 'gudang'];
            $prices = CrmProduct::query()->pluck('harga', 'id');
            $repriced = count($products) < $prices->count() || collect($products)
                ->contains(fn (array $product) => (int) $prices->get($product['id'], -1) !== (int) $product['harga']);
            // Mengubah harga, menambah, atau menghapus SKU butuh hak ubah Katalog dan izin harga di Pengaturan.
            if ($repriced) {
                $needed[] = ['katalog'];
                abort_unless(in_array($user->role, $stored['settings']['priceRoles'] ?? ['owner'], true), 403, 'Peran Anda tidak boleh mengubah harga.');
            }
        }

        $denied = array_filter($needed, fn (array $pages) => ! Access::can($user, $pages, 'edit'));
        abort_if($denied, 403, 'Anda tidak punya akses ubah untuk '.implode(', ', array_unique(array_map([Access::class, 'label'], $denied))).'.');
    }

    private function applyRecordChanges(array $changes): void
    {
        $put = fn (string $type) => $changes[$type]['put'] ?? [];
        $remove = fn (string $type) => $changes[$type]['remove'] ?? [];

        CrmOrder::applyChanges($put('orders'), $remove('orders'));

        // Invoice yang sisanya perlu dihitung ulang, termasuk pemilik lama pembayaran yang diubah/dihapus.
        $touched = CrmPayment::query()
            ->whereIn('id', array_merge(array_column($put('payments'), 'id'), $remove('payments')))
            ->pluck('inv')->all();
        $touched = array_merge($touched, array_column($put('payments'), 'inv'), array_column($put('invoices'), 'id'));

        CrmInvoice::applyChanges($put('invoices'), $remove('invoices'));
        CrmPayment::applyChanges($put('payments'), $remove('payments'));

        if ($touched = array_values(array_unique(array_filter($touched)))) {
            CrmInvoice::recalculate($touched);
        }
    }
}
