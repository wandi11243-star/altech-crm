<?php

namespace Tests\Feature;

use App\Models\CrmInvoice;
use App\Models\CrmOrder;
use App\Models\CrmPayment;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CrmDemoTest extends TestCase
{
    use RefreshDatabase;

    public function test_target_and_analysis_reports_are_computed_per_role(): void
    {
        $this->seed();
        $this->getJson('/demo/reports/sales-performance')->assertUnauthorized();
        $this->getJson('/demo/reports/analysis?section=brand')->assertUnauthorized();

        $this->postJson('/demo/login', ['username' => 'owner1', 'password' => 'AltechDemo123!'])->assertNoContent();
        $state = $this->demoState();
        $shipped = collect($state['orders'])->whereIn('status', ['dikirim', 'selesai']);
        $items = $shipped->flatMap(fn ($order) => $order['items']);
        $sum = fn ($rows) => $rows->sum(fn ($item) => $item['q'] * $item['h']);

        $this->getJson('/demo/reports/sales-performance')->assertOk()->assertJsonCount(3, 'reps')
            ->assertJsonPath('reps.u-rudi.omzet_all', $sum($shipped->where('sales', 'u-rudi')->flatMap(fn ($o) => $o['items'])))
            ->assertJsonPath('reps.u-rudi.customers', collect($state['customers'])->where('pic', 'u-rudi')->count());

        $brand = $this->getJson('/demo/reports/analysis?section=brand')->assertOk();
        $this->assertSame($sum($items), array_sum(array_column($brand->json('brands'), 'total')));
        $this->getJson('/demo/reports/analysis?section=sku')->assertOk()->assertJsonCount(10, 'top');
        $customer = collect($state['customers'])->firstWhere('status', 'aktif')['id'];
        $this->getJson('/demo/reports/analysis?section=pelanggan')->assertOk()
            ->assertJsonPath("customers.$customer.orders", collect($state['orders'])->where('cust', $customer)->count());
        $this->getJson('/demo/reports/analysis?section=rekomendasi')->assertOk()
            ->assertJsonStructure(['overdue', 'sold', 'reserved', 'ordered', 'reps']);
        $this->getJson('/demo/reports/analysis?section=tim')->assertOk()->assertJsonStructure(['lead_days']);
        $this->getJson('/demo/reports/analysis?section=bogus')->assertUnprocessable();

        $this->postJson('/demo/logout')->assertNoContent();
        $this->postJson('/demo/login', ['username' => 'ricky', 'password' => 'AltechDemo123!'])->assertNoContent();
        $this->getJson('/demo/reports/sales-performance')->assertOk()->assertJsonCount(1, 'reps')
            ->assertJsonStructure(['reps' => ['u-rudi']]);
        $this->getJson('/demo/reports/analysis?section=brand')->assertForbidden();
    }

    public function test_alerts_only_expose_what_each_role_may_see(): void
    {
        $this->seed();
        $this->getJson('/demo/alerts')->assertForbidden();

        $this->postJson('/demo/login', ['username' => 'owner1', 'password' => 'AltechDemo123!'])->assertNoContent();
        $state = $this->demoState();
        $waiting = collect($state['orders'])->where('status', 'baru');
        $pending = collect($state['payments'])->where('status', 'pending');
        $owner = $this->getJson('/demo/alerts')->assertOk()
            ->assertJsonPath('counts.orders_baru', $waiting->count())
            ->assertJsonPath('counts.payments_pending', $pending->count());
        $this->assertSame($waiting->pluck('no')->take(-10)->values()->all(), array_column($owner->json('orders'), 'no'));

        $this->postJson('/demo/logout')->assertNoContent();
        $this->postJson('/demo/login', ['username' => 'ricky', 'password' => 'AltechDemo123!'])->assertNoContent();
        $sales = $this->getJson('/demo/alerts')->assertOk()
            ->assertJsonPath('orders', [])
            ->assertJsonPath('payments', [])
            ->assertJsonMissingPath('counts.payments_pending');
        $mine = collect($state['customers'])->where('pic', 'u-rudi')->pluck('nama');
        foreach ($sales->json('invoices') as $invoice) {
            $this->assertContains($invoice['cust_nama'], $mine);
        }
    }

    public function test_demo_accounts_use_laravel_sessions_and_roles(): void
    {
        $this->seed();
        $this->assertDatabaseCount('users', 5);
        $this->postJson('/demo/login', ['username' => 'siska', 'password' => 'AltechDemo123!'])->assertUnprocessable();

        foreach (['owner1' => 'owner', 'owner2' => 'owner', 'ricky' => 'sales', 'erpis' => 'sales', 'derrick' => 'sales'] as $username => $role) {
            $credentials = ['username' => $username, 'password' => 'AltechDemo123!'];

            $this->postJson('/demo/login', $credentials)->assertNoContent();
            $this->getJson('/demo')->assertOk()->assertJsonPath('me.role', $role);
            $this->postJson('/demo/logout')->assertNoContent();
            $this->getJson('/demo')->assertExactJson(['state' => null]);
        }
    }

    public function test_catalog_api_returns_only_the_requested_page_and_applies_filters(): void
    {
        $this->seed();

        $this->getJson('/demo/catalog')->assertUnauthorized();
        $this->postJson('/demo/login', ['username' => 'ricky', 'password' => 'AltechDemo123!'])->assertNoContent();

        $first = $this->getJson('/demo/catalog')->assertOk()->assertJsonCount(20, 'data');
        $second = $this->getJson('/demo/catalog?page=2')
            ->assertOk()->assertJsonCount(20, 'data')->assertJsonPath('current_page', 2);
        $this->assertEmpty(array_intersect(array_column($first->json('data'), 'id'), array_column($second->json('data'), 'id')));

        $sku = $first->json('data.0.sku');
        $this->getJson('/demo/catalog?q='.urlencode(strtolower($sku)).'&brand=Hisense')
            ->assertOk()->assertJsonCount(1, 'data')->assertJsonPath('data.0.sku', $sku);
        $this->getJson('/demo/catalog?page=0')->assertUnprocessable();
    }

    public function test_product_lookup_limits_suggestions_and_resolves_a_scanned_sku(): void
    {
        $this->seed();
        $this->getJson('/demo/catalog/lookup?q=Hisense')->assertUnauthorized();
        $this->postJson('/demo/login', ['username' => 'ricky', 'password' => 'AltechDemo123!'])->assertNoContent();

        $this->getJson('/demo/catalog/lookup?q=Hisense')->assertOk()->assertJsonCount(10, 'data')
            ->assertJsonMissingPath('total');
        $this->getJson('/demo/catalog/lookup?sku=his-sw-std-050')->assertOk()
            ->assertJsonPath('data.sku', 'HIS-SW-STD-050')
            ->assertJsonPath('data.harga', 2650000);
        $this->getJson('/demo/catalog/lookup?sku=UNKNOWN-SKU')->assertExactJson(['data' => null]);
        $this->getJson('/demo/catalog/lookup?q=H')->assertUnprocessable();
    }

    public function test_customer_page_is_scoped_to_sales_and_omits_customer_documents(): void
    {
        $this->seed();
        $this->getJson('/demo/customers')->assertUnauthorized();
        $this->postJson('/demo/login', ['username' => 'ricky', 'password' => 'AltechDemo123!'])->assertNoContent();

        $this->getJson('/demo/customers')->assertOk()
            ->assertJsonPath('total', 5)
            ->assertJsonPath('data.0.nama', 'Toko Sinar Elektrik Nagoya')
            ->assertJsonMissingPath('data.0.details')
            ->assertJsonMissingPath('data.0.ktp');
        $this->getJson('/demo/customers?q=Kepri')->assertOk()->assertJsonPath('total', 0);
        $this->getJson('/demo/customers?q=Nagoya')->assertOk()->assertJsonPath('total', 1);

        $this->postJson('/demo/logout')->assertNoContent();
        $this->postJson('/demo/login', ['username' => 'owner1', 'password' => 'AltechDemo123!'])->assertNoContent();
        $this->getJson('/demo/customers?q=Kepri')->assertOk()
            ->assertJsonPath('data.0.nama', 'CV Mega Teknik Kepri');
    }

    public function test_order_page_is_scoped_filtered_and_paginated(): void
    {
        $this->seed();
        $this->getJson('/demo/orders')->assertUnauthorized();
        $this->postJson('/demo/login', ['username' => 'ricky', 'password' => 'AltechDemo123!'])->assertNoContent();

        $own = $this->getJson('/demo/orders')->assertOk()
            ->assertJsonPath('per_page', 20)
            ->assertJsonMissingPath('data.0.alamat')
            ->assertJsonMissingPath('data.0.penerima');
        foreach ($own->json('data') as $order) {
            $this->assertSame('u-rudi', $order['sales']);
            $this->assertNotEmpty($order['items']);
        }
        $this->assertLessThan(31, $own->json('total'));

        $this->postJson('/demo/logout')->assertNoContent();
        $this->postJson('/demo/login', ['username' => 'owner1', 'password' => 'AltechDemo123!'])->assertNoContent();
        $this->getJson('/demo/orders')->assertOk()->assertJsonPath('total', 31)->assertJsonCount(20, 'data');
        $this->getJson('/demo/orders?page=2')->assertOk()->assertJsonCount(11, 'data');
        $baru = $this->getJson('/demo/orders?status=baru')->assertOk();
        foreach ($baru->json('data') as $order) {
            $this->assertSame('baru', $order['status']);
        }
        $this->getJson('/demo/orders?status=bogus')->assertUnprocessable();
    }

    public function test_finance_pages_are_scoped_summarised_and_paginated(): void
    {
        $this->seed();
        $this->getJson('/demo/invoices?section=open')->assertUnauthorized();
        $this->postJson('/demo/login', ['username' => 'ricky', 'password' => 'AltechDemo123!'])->assertNoContent();

        $open = $this->getJson('/demo/invoices?section=open')->assertOk()
            ->assertJsonStructure(['data', 'summary' => ['total', 'over', 'giro', 'soon', 'aging']]);
        foreach ($open->json('data') as $invoice) {
            $this->assertGreaterThan(0, $invoice['sisa']);
            $this->assertSame('u-rudi', $invoice['pic']);
        }
        $this->assertSame($open->json('total'), $open->json('summary.total.count'));
        $this->getJson('/demo/invoices?section=bogus')->assertUnprocessable();
        $this->getJson('/demo/payments?status=pending')->assertForbidden();

        $this->postJson('/demo/logout')->assertNoContent();
        $this->postJson('/demo/login', ['username' => 'owner1', 'password' => 'AltechDemo123!'])->assertNoContent();
        $all = $this->getJson('/demo/invoices?section=open')->assertOk();
        $this->assertGreaterThanOrEqual($open->json('total'), $all->json('total'));
        $this->assertSame(
            collect($all->json('data'))->sortBy('jto')->pluck('id')->all(),
            collect($all->json('data'))->pluck('id')->all()
        );
        $pending = $this->getJson('/demo/payments?status=pending')->assertOk()->assertJsonStructure(['summary' => ['pending_count', 'pending_sum', 'kas_month']]);
        foreach ($pending->json('data') as $payment) {
            $this->assertSame('pending', $payment['status']);
        }
        $this->getJson('/demo/payments?status=verified')->assertOk()->assertJsonMissingPath('summary');
        $this->assertDatabaseCount('crm_payments', 23);
    }

    public function test_summary_reports_match_the_records_and_respect_roles(): void
    {
        $this->seed();
        $this->getJson('/demo/dashboard')->assertUnauthorized();
        $this->getJson('/demo/reports/finance')->assertUnauthorized();

        $this->postJson('/demo/login', ['username' => 'owner1', 'password' => 'AltechDemo123!'])->assertNoContent();
        $state = $this->demoState();
        $orders = collect($state['orders']);
        $payments = collect($state['payments']);
        $shipped = $orders->whereIn('status', ['dikirim', 'selesai']);
        $subtotal = fn (array $order) => collect($order['items'])->sum(fn ($item) => $item['q'] * $item['h']);
        $thisMonth = fn (array $record) => str_starts_with($record['tgl'], now()->format('Y-m'));
        $omzet = $shipped->filter($thisMonth)->sum($subtotal);
        $unpaid = collect($state['invoices'])->sum(fn ($invoice) => max(0, $invoice['jumlah']
            - $payments->where('status', 'verified')->where('inv', $invoice['id'])->sum('jumlah')));

        $this->getJson('/demo/dashboard')->assertOk()
            ->assertJsonPath('omzet_month', $omzet)
            ->assertJsonPath('piutang.sum', $unpaid)
            ->assertJsonPath('orders_baru', $orders->where('status', 'baru')->count())
            ->assertJsonPath('payments_pending', $payments->where('status', 'pending')->count())
            ->assertJsonCount(8, 'recent_orders');
        $this->getJson('/demo/reports/finance')->assertOk()
            ->assertJsonCount(6, 'months')
            ->assertJsonPath('months.5.omzet', $omzet)
            ->assertJsonPath('piutang', $unpaid)
            ->assertJsonPath('brands.0.total', $shipped->flatMap(fn ($o) => $o['items'])->where('brand', 'Hisense')->sum(fn ($i) => $i['q'] * $i['h']));

        $this->postJson('/demo/logout')->assertNoContent();
        $this->postJson('/demo/login', ['username' => 'ricky', 'password' => 'AltechDemo123!'])->assertNoContent();
        $mine = $this->getJson('/demo/dashboard')->assertOk()
            ->assertJsonPath('omzet_month', $shipped->where('sales', 'u-rudi')->filter($thisMonth)->sum($subtotal))
            ->assertJsonMissingPath('brands')
            ->assertJsonMissingPath('payments_pending');
        foreach ($mine->json('recent_orders') as $order) {
            $this->assertSame('u-rudi', $order['sales']);
        }
        $this->getJson('/demo/reports/finance')->assertForbidden();
    }

    public function test_pages_send_security_headers_without_inline_scripts(): void
    {
        $page = $this->get('/')->assertOk()
            ->assertHeader('X-Frame-Options', 'DENY')
            ->assertHeader('X-Content-Type-Options', 'nosniff');
        $policy = $page->headers->get('Content-Security-Policy');
        $this->assertStringContainsString("frame-ancestors 'none'", $policy);
        $this->assertStringNotContainsString("script-src 'self' 'unsafe-inline'", $policy);
        preg_match("/'nonce-([^']+)'/", $policy, $nonce);
        $this->assertNotEmpty($nonce);

        // Setiap <script> di halaman harus dari server sendiri dan membawa nonce yang sama.
        preg_match_all('/<script\b[^>]*>/', $page->getContent(), $scripts);
        foreach ($scripts[0] as $tag) {
            $this->assertStringContainsString('nonce="'.$nonce[1].'"', $tag);
            $this->assertDoesNotMatchRegularExpression('/src="https?:/', $tag);
        }
        $this->assertStringNotContainsString('cdn.tailwindcss.com', $page->getContent());
        $this->assertStringNotContainsString('fonts.googleapis.com', $page->getContent());
    }

    public function test_login_data_leaves_out_orders_invoices_and_payments(): void
    {
        $this->seed();
        $this->postJson('/demo/login', ['username' => 'owner1', 'password' => 'AltechDemo123!'])->assertNoContent();

        $this->getJson('/demo')->assertOk()
            ->assertJsonStructure(['state' => ['products', 'customers', 'quotes', 'sjs']])
            ->assertJsonMissingPath('state.orders')
            ->assertJsonMissingPath('state.invoices')
            ->assertJsonMissingPath('state.payments');
    }

    public function test_records_api_returns_what_a_screen_needs_with_complete_invoices(): void
    {
        $this->seed();
        $this->getJson('/demo/records?active=1')->assertUnauthorized();
        $this->postJson('/demo/login', ['username' => 'owner1', 'password' => 'AltechDemo123!'])->assertNoContent();
        $all = $this->demoState();
        $ids = fn ($rows) => collect($rows)->pluck('id')->sort()->values()->all();

        $active = $this->getJson('/demo/records?active=1')->assertOk()->json();
        $running = collect($all['orders'])->whereIn('status', ['baru', 'disetujui', 'surat_jalan', 'dikirim']);
        $this->assertEmpty(array_diff($running->pluck('id')->all(), $ids($active['orders'])));
        $this->assertEmpty(array_diff($ids(collect($all['invoices'])->where('sisa', '>', 0)), $ids($active['invoices'])));
        $this->assertEmpty(array_diff($ids(collect($all['payments'])->where('status', 'pending')), $ids($active['payments'])));
        $this->assertLessThan(count($all['orders']), count($active['orders']));
        $this->assertInvoicesComplete($active, $all);

        $customer = $all['invoices'][0]['cust'];
        $history = $this->getJson("/demo/records?customer=$customer")->assertOk()->json();
        $this->assertEmpty(array_diff($ids(collect($all['orders'])->where('cust', $customer)), $ids($history['orders'])));
        $this->assertInvoicesComplete($history, $all);

        $invoice = $all['invoices'][0];
        $one = $this->getJson("/demo/records?orders[]={$invoice['order']}")->assertOk()->assertJsonCount(1, 'orders')->json();
        $this->assertContains($invoice['id'], $ids($one['invoices']));
        $this->assertInvoicesComplete($one, $all);

        $payment = collect($all['payments'])->firstWhere('visit', '!=', null);
        $this->assertNotNull($payment, 'Data contoh harus punya pembayaran dari kunjungan.');
        $visit = $this->getJson("/demo/records?visit={$payment['visit']}")->assertOk()->json();
        $this->assertContains($payment['id'], $ids($visit['payments']));
        $this->assertInvoicesComplete($visit, $all);

        $this->getJson('/demo/records')->assertOk()->assertExactJson(['orders' => [], 'invoices' => [], 'payments' => []]);
        $this->getJson('/demo/records?since=kemarin')->assertUnprocessable();
    }

    public function test_saving_changes_only_touches_the_records_that_were_sent(): void
    {
        $this->seed();
        $this->postJson('/demo/login', ['username' => 'owner1', 'password' => 'AltechDemo123!'])->assertNoContent();
        $data = $this->getJson('/demo')->json();
        $state = $data['state'];
        unset($state['products'], $state['customers']);
        $before = $this->demoState();

        $changed = collect($before['orders'])->firstWhere('status', 'baru');
        $changed['status'] = 'batal';
        $added = array_replace($before['orders'][0], ['id' => 'o-test', 'no' => 'SO-TEST', 'status' => 'disetujui']);

        $this->putJson('/demo', ['version' => $data['version'], 'state' => $state, 'changes' => [
            'orders' => ['put' => [$added, $changed], 'remove' => []],
        ]])->assertOk();

        $after = CrmOrder::snapshot();
        $this->assertCount(count($before['orders']) + 1, $after);
        $this->assertSame('o-test', $after[0]['id']);
        $this->assertDatabaseHas('crm_orders', ['id' => $changed['id'], 'status' => 'batal']);
        $this->assertDatabaseCount('crm_invoices', count($before['invoices']));
        $this->assertDatabaseCount('crm_payments', count($before['payments']));
        $untouched = fn (array $orders) => collect($orders)->whereNotIn('id', [$changed['id'], 'o-test'])->values()->all();
        $this->assertEquals($untouched($before['orders']), $untouched(json_decode(json_encode($after), true)));
    }

    public function test_saving_and_rejecting_a_payment_updates_the_invoice_balance(): void
    {
        $this->seed();
        $this->postJson('/demo/login', ['username' => 'owner1', 'password' => 'AltechDemo123!'])->assertNoContent();
        $data = $this->getJson('/demo')->json();
        $state = $data['state'];
        unset($state['products'], $state['customers']);
        $invoice = collect(CrmInvoice::snapshot())->firstWhere('sisa', '>', 0);
        $payment = ['id' => 'p-test', 'cust' => $invoice['cust'], 'inv' => $invoice['id'], 'tgl' => now()->toDateString(),
            'jumlah' => $invoice['sisa'], 'metode' => 'transfer', 'diterima' => 'u-rudi', 'status' => 'verified'];
        $count = CrmPayment::query()->count();

        $this->putJson('/demo', ['version' => $data['version'], 'state' => $state,
            'changes' => ['payments' => ['put' => [$payment]]]])->assertOk();
        $this->assertDatabaseHas('crm_invoices', ['id' => $invoice['id'], 'sisa' => 0, 'status' => 'lunas']);
        $this->assertDatabaseCount('crm_payments', $count + 1);

        $this->putJson('/demo', ['version' => $data['version'] + 1, 'state' => $state,
            'changes' => ['payments' => ['remove' => ['p-test']]]])->assertOk();
        $this->assertDatabaseHas('crm_invoices', ['id' => $invoice['id'], 'sisa' => $invoice['sisa']]);
        $this->assertDatabaseCount('crm_payments', $count);
    }

    public function test_full_record_lists_from_an_outdated_tab_are_rejected(): void
    {
        $this->seed();
        $this->postJson('/demo/login', ['username' => 'owner1', 'password' => 'AltechDemo123!'])->assertNoContent();
        $data = $this->getJson('/demo')->json();
        $state = $data['state'];
        $state['orders'] = [CrmOrder::snapshot()[0]];

        $this->putJson('/demo', ['version' => $data['version'], 'state' => $state])
            ->assertUnprocessable()->assertJsonValidationErrors('state.orders');
        $this->assertDatabaseCount('crm_orders', 31);
    }

    public function test_demo_changes_persist_across_roles_and_reject_stale_writes(): void
    {
        $this->seed();

        $this->putJson('/demo', [])->assertUnauthorized();
        $this->postJson('/demo/login', ['username' => 'ricky', 'password' => 'wrong'])->assertUnprocessable();
        $this->postJson('/demo/login', ['username' => 'ricky', 'password' => 'AltechDemo123!'])->assertNoContent();

        $snapshot = $this->getJson('/demo')->json();
        $state = $snapshot['state'];
        $state['customers'][0]['nama'] = 'Pelanggan Demo Batam';
        $state['me'] = ['role' => 'owner'];
        $state['products'][0]['stok'] = 27;

        $this->putJson('/demo', ['version' => 0, 'state' => $state])->assertOk()->assertJsonPath('version', 1);
        $this->putJson('/demo', ['version' => 0, 'state' => $state])->assertConflict();
        $this->getJson('/demo/catalog')->assertJsonPath('data.0.stok', 27);
        $this->assertDatabaseHas('crm_products', ['id' => $state['products'][0]['id'], 'stok' => 27]);
        $this->assertDatabaseHas('crm_customers', ['id' => $state['customers'][0]['id'], 'nama' => 'Pelanggan Demo Batam']);
        unset($state['products'], $state['customers']);
        $this->putJson('/demo', ['version' => 1, 'state' => $state])->assertOk();
        $this->getJson('/demo')->assertJsonPath('me.role', 'sales')->assertJsonPath('state.me', null)
            ->assertJsonPath('state.products.0.stok', 27);

        $this->postJson('/demo/logout')->assertNoContent();
        $this->postJson('/demo/login', ['username' => 'owner2', 'password' => 'AltechDemo123!'])->assertNoContent();
        $this->getJson('/demo')->assertJsonPath('state.customers.0.nama', 'Pelanggan Demo Batam');
    }

    public function test_owner_manages_role_access_and_every_api_enforces_it(): void
    {
        $this->seed();
        $this->getJson('/demo/access')->assertUnauthorized();
        $this->postJson('/demo/login', ['username' => 'ricky', 'password' => 'AltechDemo123!'])->assertNoContent();
        $this->getJson('/demo/access')->assertForbidden();
        $this->getJson('/demo')->assertJsonPath('me.access.penjualan', 'edit')->assertJsonPath('me.access.pengaturan', 'none');
        $this->postJson('/demo/logout')->assertNoContent();

        $this->postJson('/demo/login', ['username' => 'owner1', 'password' => 'AltechDemo123!'])->assertNoContent();
        $matrix = $this->getJson('/demo/access')->assertOk()->json('matrix');
        $this->assertSame('edit', $matrix['owner']['pengaturan']);
        unset($matrix['owner']);
        $matrix['sales']['penjualan'] = 'view';
        $matrix['sales']['pelanggan'] = 'none';
        $matrix['sales']['kunjungan'] = 'view';
        $matrix['sales']['penawaran'] = 'view';
        $matrix['sales']['garansi'] = 'none';
        $bad = $matrix;
        $bad['sales']['penjualan'] = 'admin';
        $this->putJson('/demo/access', ['matrix' => $bad])->assertUnprocessable();
        $this->putJson('/demo/access', ['matrix' => $matrix])->assertOk()->assertJsonPath('matrix.sales.penjualan', 'view');
        $this->postJson('/demo/logout')->assertNoContent();

        $this->postJson('/demo/login', ['username' => 'ricky', 'password' => 'AltechDemo123!'])->assertNoContent();
        $this->getJson('/demo/orders')->assertOk();
        $this->getJson('/demo/customers')->assertForbidden();
        $data = $this->getJson('/demo')->assertJsonPath('me.access.penjualan', 'view')->assertJsonPath('state.claims', [])->json();
        $state = $data['state'];
        unset($state['products'], $state['customers']);
        $order = array_replace(CrmOrder::snapshot()[0], ['id' => 'o-view', 'no' => 'SO-VIEW', 'status' => 'baru']);
        $order = json_decode(json_encode($order), true);

        // Hanya-lihat tidak boleh menambah order atau mengubah pengaturan.
        $this->putJson('/demo', ['version' => $data['version'], 'state' => $state, 'changes' => ['orders' => ['put' => [$order]]]])
            ->assertForbidden();
        $settings = $state;
        $settings['settings']['ppn'] = 0;
        $this->putJson('/demo', ['version' => $data['version'], 'state' => $settings])->assertForbidden();
        $this->assertDatabaseMissing('crm_orders', ['id' => 'o-view']);

        // Simpan tanpa perubahan tetap boleh, dan klaim yang tidak dikirim tidak ikut terhapus.
        $this->putJson('/demo', ['version' => $data['version'], 'state' => $state])->assertOk();
        $this->postJson('/demo/logout')->assertNoContent();
        $this->postJson('/demo/login', ['username' => 'owner1', 'password' => 'AltechDemo123!'])->assertNoContent();
        $this->assertNotEmpty($this->getJson('/demo')->json('state.claims'));
    }

    public function test_dashboard_chart_sums_shipped_orders_per_period(): void
    {
        $this->seed();
        $this->getJson('/demo/reports/omzet?range=bulan')->assertUnauthorized();
        $this->postJson('/demo/login', ['username' => 'owner1', 'password' => 'AltechDemo123!'])->assertNoContent();
        $this->getJson('/demo/reports/omzet?range=minggu')->assertUnprocessable();

        $expected = (int) CrmOrder::shippedItems()->where('crm_orders.tgl', '>=', now()->subDays(29)->toDateString())
            ->selectRaw('SUM(crm_order_items.q * crm_order_items.h) AS total')->value('total');
        $recent = $this->getJson('/demo/reports/omzet?range=terkini')->assertOk()->json('points');
        $this->assertCount(30, $recent);
        $this->assertSame(now()->toDateString(), end($recent)['key']);
        $this->assertSame($expected, array_sum(array_column($recent, 'total')));

        $this->assertCount(12, $this->getJson('/demo/reports/omzet?range=bulan')->json('points'));
        $years = $this->getJson('/demo/reports/omzet?range=tahun')->json('points');
        $this->assertCount(5, $years);
        $this->assertSame((int) CrmOrder::shippedItems()->where('crm_orders.tgl', '>=', now()->subYears(4)->startOfYear()->toDateString())
            ->selectRaw('SUM(crm_order_items.q * crm_order_items.h) AS total')->value('total'), array_sum(array_column($years, 'total')));

        $this->postJson('/demo/logout')->assertNoContent();
        $this->postJson('/demo/login', ['username' => 'ricky', 'password' => 'AltechDemo123!'])->assertNoContent();
        $mine = array_sum(array_column($this->getJson('/demo/reports/omzet?range=tahun')->json('points'), 'total'));
        $this->assertLessThanOrEqual(array_sum(array_column($years, 'total')), $mine);
    }

    public function test_app_can_be_installed(): void
    {
        $manifest = json_decode(file_get_contents(public_path('manifest.webmanifest')), true);
        $this->assertSame('standalone', $manifest['display']);
        foreach ($manifest['icons'] as $icon) {
            $this->assertFileExists(public_path(ltrim($icon['src'], '/')));
        }
        $this->assertFileExists(public_path('sw.js'));
        $this->assertStringNotContainsString('/demo', implode("
", array_filter(explode("
", file_get_contents(public_path('sw.js'))), fn ($line) => ! str_contains($line, '*'))));
        $this->get('/')->assertSee('manifest.webmanifest', false);
    }

    /** Data login ditambah order, invoice, dan pembayaran langsung dari database. */
    private function demoState(): array
    {
        return $this->getJson('/demo')->json('state') + json_decode(json_encode([
            'orders' => CrmOrder::snapshot(),
            'invoices' => CrmInvoice::snapshot(),
            'payments' => CrmPayment::snapshot(),
        ]), true);
    }

    /** Setiap invoice yang dikirim harus disertai order dan seluruh pembayarannya. */
    private function assertInvoicesComplete(array $records, array $all): void
    {
        $orders = array_column($records['orders'], 'id');
        $payments = array_column($records['payments'], 'id');

        foreach ($records['invoices'] as $invoice) {
            $this->assertContains($invoice['order'], $orders);
            foreach (collect($all['payments'])->where('inv', $invoice['id']) as $payment) {
                $this->assertContains($payment['id'], $payments);
            }
        }
    }
}
