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

    public function test_wipe_data_keeps_accounts_and_settings_and_writes_a_backup(): void
    {
        putenv('CRM_INITIAL_PASSWORD=Kata-Sandi-Awal-2026');
        $this->artisan('crm:install')->assertExitCode(0);
        putenv('CRM_INITIAL_PASSWORD');
        $before = json_decode(DB::table('crm_demo_states')->find(1)->payload, true);

        $this->artisan('crm:wipe-data')->assertExitCode(1);
        $this->assertGreaterThan(0, DB::table('crm_products')->count());

        $this->artisan('crm:wipe-data', ['--force' => true])->assertExitCode(0);

        foreach (\App\Support\DemoData::DATA_TABLES as $table) {
            $this->assertSame(0, DB::table($table)->count(), $table);
        }
        $after = json_decode(DB::table('crm_demo_states')->find(1)->payload, true);
        $this->assertSame($before['settings'], $after['settings']);
        $this->assertSame($before['users'], $after['users']);
        $this->assertSame([], $after['brands']);
        $this->assertSame([], $after['visits']);
        $this->assertSame(1001, $after['seq']['so']);
        $this->assertSame(5, DB::table('users')->whereNotNull('crm_id')->count());

        $backups = glob(storage_path('app/private/backups/sebelum-dikosongkan-*.json'));
        $this->assertNotEmpty($backups);
        $saved = json_decode(file_get_contents(end($backups)), true);
        $this->assertCount(91, $saved['tables']['crm_products']);
        array_map('unlink', $backups);
    }

    public function test_demo_seeder_is_refused_in_production(): void
    {
        $this->app->detectEnvironment(fn () => 'production');

        $this->expectException(\RuntimeException::class);
        (new \Database\Seeders\DatabaseSeeder)->run();
    }
}
