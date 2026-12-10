<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CrmDemoTest extends TestCase
{
    use RefreshDatabase;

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

        $this->getJson('/demo/catalog')->assertForbidden();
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
        $this->getJson('/demo/catalog/lookup?q=Hisense')->assertForbidden();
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
        $this->getJson('/demo/customers')->assertForbidden();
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
        $this->getJson('/demo/orders')->assertForbidden();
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
}
