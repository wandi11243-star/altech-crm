<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class PasswordChangeTest extends TestCase
{
    use RefreshDatabase;

    private function login(string $user): void
    {
        $this->postJson('/demo/login', ['username' => $user, 'password' => 'AltechDemo123!'])->assertNoContent();
    }

    public function test_user_changes_own_password_after_confirming_the_current_one(): void
    {
        $this->seed();
        $this->postJson('/demo/password', [])->assertUnauthorized();
        $this->login('ricky');

        $this->postJson('/demo/password', ['current_password' => 'salah-sekali', 'password' => 'Sandi-Baru-2026', 'password_confirmation' => 'Sandi-Baru-2026'])
            ->assertUnprocessable()->assertJsonPath('message', 'Password saat ini salah.');
        $this->postJson('/demo/password', ['current_password' => 'AltechDemo123!', 'password' => 'pendek', 'password_confirmation' => 'pendek'])
            ->assertUnprocessable();
        $this->postJson('/demo/password', ['current_password' => 'AltechDemo123!', 'password' => 'ricky', 'password_confirmation' => 'ricky'])
            ->assertUnprocessable();
        $this->postJson('/demo/password', ['current_password' => 'AltechDemo123!', 'password' => 'Sandi-Baru-2026', 'password_confirmation' => 'beda'])
            ->assertUnprocessable();

        $this->postJson('/demo/password', ['current_password' => 'AltechDemo123!', 'password' => 'Sandi-Baru-2026', 'password_confirmation' => 'Sandi-Baru-2026'])
            ->assertNoContent();
        $this->getJson('/demo')->assertOk()->assertJsonPath('me.role', 'sales');

        $hash = DB::table('users')->where('username', 'ricky')->value('password');
        $this->assertTrue(Hash::check('Sandi-Baru-2026', $hash));
        $this->assertFalse(Hash::check('AltechDemo123!', $hash));
        $this->assertTrue(Hash::check('AltechDemo123!', DB::table('users')->where('username', 'erpis')->value('password')));
    }

    public function test_only_the_owner_can_reset_another_users_password_and_it_ends_their_sessions(): void
    {
        $this->seed();
        $erpis = DB::table('users')->where('username', 'erpis')->first();
        DB::table('sessions')->insert(['id' => 'sesi-erpis', 'user_id' => $erpis->id, 'payload' => '', 'last_activity' => time()]);

        $owner = ['current_password' => 'AltechDemo123!'];
        $url = "/demo/users/{$erpis->crm_id}/password";

        $this->login('ricky');
        $this->postJson($url, $owner)->assertForbidden();
        $this->assertTrue(Hash::check('AltechDemo123!', DB::table('users')->find($erpis->id)->password));

        $this->postJson('/demo/logout')->assertNoContent();
        $this->login('owner1');
        $this->postJson($url, [])->assertUnprocessable();
        $this->postJson($url, ['current_password' => 'salah-sekali'])->assertUnprocessable()->assertJsonPath('message', 'Password Anda salah.');
        $this->assertTrue(Hash::check('AltechDemo123!', DB::table('users')->find($erpis->id)->password));
        $this->postJson('/demo/users/tidak-ada/password', $owner)->assertNotFound();

        $password = $this->postJson($url, $owner)->assertOk()->assertHeader('Cache-Control', 'no-store, private')->json('password');
        $this->assertSame(12, strlen($password));
        $this->assertTrue(Hash::check($password, DB::table('users')->find($erpis->id)->password));
        $this->assertSame(0, DB::table('sessions')->where('user_id', $erpis->id)->count());
        $this->getJson('/demo')->assertOk()->assertJsonPath('me.role', 'owner');
    }
}
