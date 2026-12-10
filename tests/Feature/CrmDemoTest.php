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

        $this->putJson('/demo', ['version' => 0, 'state' => $state])->assertOk()->assertJsonPath('version', 1);
        $this->putJson('/demo', ['version' => 0, 'state' => $state])->assertConflict();
        $this->getJson('/demo')->assertJsonPath('me.role', 'sales')->assertJsonPath('state.me', null);

        $this->postJson('/demo/logout')->assertNoContent();
        $this->postJson('/demo/login', ['username' => 'owner2', 'password' => 'AltechDemo123!'])->assertNoContent();
        $this->getJson('/demo')->assertJsonPath('state.customers.0.nama', 'Pelanggan Demo Batam');
    }
}
