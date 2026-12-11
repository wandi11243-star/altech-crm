<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class InstallCommandTest extends TestCase
{
    use RefreshDatabase;

    public function test_install_needs_a_strong_password(): void
    {
        putenv('CRM_INITIAL_PASSWORD=pendek');
        $this->artisan('crm:install')->assertExitCode(1);
        putenv('CRM_INITIAL_PASSWORD');

        $this->assertSame(0, DB::table('users')->count());
    }

    public function test_install_fills_an_empty_database_once(): void
    {
        putenv('CRM_INITIAL_PASSWORD=Kata-Sandi-Awal-2026');
        $this->artisan('crm:install')->assertExitCode(0);
        putenv('CRM_INITIAL_PASSWORD');

        $owner = DB::table('users')->where('role', 'owner')->first();
        $this->assertNotNull($owner);
        $this->assertTrue(Hash::check('Kata-Sandi-Awal-2026', $owner->password));
        $this->assertFalse(Hash::check('AltechDemo123!', $owner->password));
        $this->assertTrue(DB::table('crm_demo_states')->where('id', 1)->exists());

        DB::table('users')->where('id', $owner->id)->update(['password' => Hash::make('Sudah-Diganti-2026')]);
        $this->artisan('crm:install')->assertExitCode(0);
        $this->assertTrue(Hash::check('Sudah-Diganti-2026', DB::table('users')->find($owner->id)->password));
    }

    public function test_install_refuses_the_demo_password(): void
    {
        putenv('CRM_INITIAL_PASSWORD=AltechDemo123!');
        $this->artisan('crm:install')->assertExitCode(1);
        putenv('CRM_INITIAL_PASSWORD');

        $this->assertSame(0, DB::table('users')->count());
    }

    public function test_reset_passwords_replaces_every_account_password_and_ends_sessions(): void
    {
        putenv('CRM_INITIAL_PASSWORD=Kata-Sandi-Awal-2026');
        $this->artisan('crm:install')->assertExitCode(0);
        $owner = DB::table('users')->where('role', 'owner')->first();
        DB::table('sessions')->insert(['id' => 'abc', 'user_id' => $owner->id, 'payload' => '', 'last_activity' => time()]);

        putenv('CRM_INITIAL_PASSWORD=AltechDemo123!');
        $this->artisan('crm:reset-passwords')->assertExitCode(1);
        putenv('CRM_INITIAL_PASSWORD=Sandi-Baru-Server-2026');
        $this->artisan('crm:reset-passwords')->assertExitCode(0);
        putenv('CRM_INITIAL_PASSWORD');

        foreach (DB::table('users')->whereNotNull('crm_id')->get() as $user) {
            $this->assertTrue(Hash::check('Sandi-Baru-Server-2026', $user->password));
        }
        $this->assertSame(0, DB::table('sessions')->count());
    }

    public function test_demo_seeder_is_refused_in_production(): void
    {
        $this->app->detectEnvironment(fn () => 'production');

        $this->expectException(\RuntimeException::class);
        (new \Database\Seeders\DatabaseSeeder)->run();
    }
}
