<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class AddUserTest extends TestCase
{
    use RefreshDatabase;

    private function login(string $user, string $password = 'AltechDemo123!'): void
    {
        $this->postJson('/demo/login', ['username' => $user, 'password' => $password])->assertNoContent();
    }

    public function test_only_the_owner_adds_users_after_confirming_their_password(): void
    {
        $this->seed();
        $new = ['name' => 'Sari', 'username' => ' Sari.W ', 'role' => 'sales', 'current_password' => 'AltechDemo123!'];
        $this->postJson('/demo/users', $new)->assertUnauthorized();
        $this->login('ricky');
        $this->postJson('/demo/users', $new)->assertForbidden();
        $this->postJson('/demo/logout')->assertNoContent();

        $this->login('owner1');
        foreach ([['current_password' => 'salah-sekali'], ['role' => 'bos'], ['username' => 'ricky'], ['username' => 'a b'], ['name' => '']] as $bad) {
            $this->postJson('/demo/users', $bad + $new)->assertUnprocessable();
        }
        $this->assertDatabaseCount('users', 5);

        $password = $this->postJson('/demo/users', $new)->assertCreated()->assertJsonPath('user.user', 'sari.w')->json('password');
        $users = $this->getJson('/demo')->assertOk()->json('state.users');
        $this->assertContains('sari.w', array_column($users, 'user'));

        // Akun lain tetap bisa menyimpan data setelah ada pengguna baru.
        $this->postJson('/demo/logout')->assertNoContent();
        $this->login('sari.w', $password);
        $loaded = $this->getJson('/demo')->assertJsonPath('me.role', 'sales')->json();
        $state = $loaded['state'];
        unset($state['orders'], $state['invoices'], $state['payments'], $state['products'], $state['customers']);
        $this->putJson('/demo', ['version' => $loaded['version'], 'state' => $state])->assertOk();
        $this->assertSame(6, DB::table('users')->count());
    }

    public function test_owner_disables_and_deletes_accounts_without_losing_history(): void
    {
        $this->seed();
        $owner = ['current_password' => 'AltechDemo123!'];
        $ricky = DB::table('users')->where('username', 'ricky')->first();
        DB::table('sessions')->insert(['id' => 'sesi-ricky', 'user_id' => $ricky->id, 'payload' => '', 'last_activity' => time()]);
        $url = "/demo/users/{$ricky->crm_id}";

        $this->login('erpis');
        $this->putJson("$url/status", ['active' => false] + $owner)->assertForbidden();
        $this->deleteJson($url, $owner)->assertForbidden();
        $this->postJson('/demo/logout')->assertNoContent();

        $this->login('owner1');
        $self = DB::table('users')->where('username', 'owner1')->value('crm_id');
        $this->putJson("$url/status", ['active' => false, 'current_password' => 'salah-sekali'])->assertUnprocessable();
        $this->deleteJson("/demo/users/$self", $owner)->assertUnprocessable();
        // Ricky punya pelanggan, jadi hanya bisa dinonaktifkan.
        $this->deleteJson($url, $owner)->assertUnprocessable();
        $this->assertDatabaseHas('users', ['username' => 'ricky']);

        $this->putJson("$url/status", ['active' => false] + $owner)->assertNoContent();
        $this->assertDatabaseMissing('sessions', ['id' => 'sesi-ricky']);
        $this->assertSame([$ricky->crm_id], $this->getJson('/demo')->json('nonaktif'));
        $this->postJson('/demo/logout')->assertNoContent();
        $this->postJson('/demo/login', ['username' => 'ricky', 'password' => 'AltechDemo123!'])->assertUnprocessable();

        $this->login('owner1');
        $this->putJson("$url/status", ['active' => true] + $owner)->assertNoContent();

        $this->postJson('/demo/users', ['name' => 'Baru', 'username' => 'baru', 'role' => 'sales'] + $owner)->assertCreated();
        $id = DB::table('users')->where('username', 'baru')->value('crm_id');
        $this->deleteJson("/demo/users/$id", $owner)->assertNoContent();
        $this->assertDatabaseMissing('users', ['username' => 'baru']);
        $this->assertNotContains('baru', array_column($this->getJson('/demo')->json('state.users'), 'user'));

        $this->postJson('/demo/logout')->assertNoContent();
        $this->login('ricky');
    }
}
