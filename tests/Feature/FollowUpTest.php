<?php

namespace Tests\Feature;

use App\Models\CrmOrder;
use App\Models\User;
use App\Support\Access;
use App\Support\DemoData;
use App\Support\FollowUp;
use App\Support\PushSender;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Mockery\MockInterface;
use Tests\TestCase;

class FollowUpTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->travelTo('2026-12-23 09:00:00');
        Access::forget();
        $this->seed();
        // Mulai dari riwayat kosong supaya jadwal di tes mudah dihitung.
        DB::table('crm_follow_ups')->delete();
        DB::table('crm_follow_states')->delete();
    }

    private function login(string $username): User
    {
        $user = User::query()->where('username', $username)->firstOrFail();
        $this->actingAs($user);

        return $user;
    }

    private function mine(string $pic = 'u-rudi'): string
    {
        return DB::table('crm_customers')->where('pic', $pic)->where('status', 'aktif')->value('id');
    }

    private function row(string $cust): array
    {
        return collect($this->getJson('/demo/followups')->assertOk()->json('customers'))->firstWhere('id', $cust);
    }

    public function test_each_trophy_sets_when_the_customer_is_due_again(): void
    {
        $this->login('ricky');
        $cust = $this->mine();
        $this->assertNull($this->row($cust)['due_on']);

        foreach (['platinum' => '2026-12-24', 'gold' => '2026-12-30', 'silver' => '2027-01-06', 'bronze' => '2027-01-22'] as $tier => $due) {
            $this->putJson("/demo/followups/$cust/tier", ['tier' => $tier])->assertOk()->assertJsonPath('tier', $tier);
            if ($tier === 'platinum') {
                // Belum pernah dihubungi: langsung masuk jadwal hari ini.
                $this->assertSame(0, $this->row($cust)['late']);
                $this->postJson('/demo/followups', ['cust' => $cust, 'method' => 'wa', 'result' => 'hangat'])->assertCreated();
            }
            $this->assertSame($due, $this->row($cust)['due_on']);
        }
        $this->assertSame(4, DB::table('crm_tier_logs')->where('cust', $cust)->count());

        $this->travelTo('2027-01-25 09:00:00');
        $this->assertSame(3, $this->row($cust)['late']);
        $this->assertContains($cust, array_column($this->getJson('/demo/followups')->json('due'), 'id'));
    }

    public function test_changed_intervals_apply_and_invalid_ones_fall_back(): void
    {
        $this->login('ricky');
        $state = json_decode(DB::table('crm_demo_states')->value('payload'), true);
        $state['settings']['piala'] = ['platinum' => 2, 'gold' => 0, 'silver' => 'x'];
        DB::table('crm_demo_states')->update(['payload' => json_encode($state)]);

        $this->assertSame(['platinum' => 2, 'gold' => 7, 'silver' => 14, 'bronze' => 30], FollowUp::intervals());
    }

    public function test_promised_date_wins_over_the_trophy_until_the_next_check_in(): void
    {
        $this->login('ricky');
        $cust = $this->mine();
        $this->putJson("/demo/followups/$cust/tier", ['tier' => 'platinum'])->assertOk();
        $this->postJson('/demo/followups', ['cust' => $cust, 'method' => 'telp', 'result' => 'janji', 'next_on' => '2026-12-28'])
            ->assertCreated()->assertJsonPath('history.0.method', 'telp');
        $this->assertSame('2026-12-28', $this->row($cust)['due_on']);

        $this->travelTo('2026-12-28 10:00:00');
        $this->postJson('/demo/followups', ['cust' => $cust, 'method' => 'email', 'result' => 'deal'])->assertCreated();
        $this->assertSame('2026-12-29', $this->row($cust)['due_on']);
    }

    public function test_finished_visits_count_as_follow_ups_once(): void
    {
        $this->login('ricky');
        $cust = $this->mine();
        $state = $this->getJson('/demo')->json();
        $body = $state['state'];
        unset($body['customers'], $body['products']);
        $visit = ['id' => 'vs-test', 'sales' => 'u-rudi', 'cust' => $cust, 'tgl' => '2026-12-23', 'status' => 'berlangsung', 'cin' => ['ms' => now()->getTimestampMs()]];
        $body['visits'][] = $visit;
        $this->putJson('/demo', ['version' => $state['version'], 'state' => $body])->assertOk();
        $this->assertDatabaseMissing('crm_follow_ups', ['visit_id' => 'vs-test']);

        array_pop($body['visits']);
        $body['visits'][] = ['status' => 'selesai', 'cout' => ['ms' => now()->getTimestampMs()], 'hasil' => 'panas', 'catatan' => 'Minta penawaran'] + $visit;
        $this->putJson('/demo', ['version' => $state['version'] + 1, 'state' => $body])->assertOk();
        $this->putJson('/demo', ['version' => $state['version'] + 2, 'state' => $body])->assertOk();

        $this->assertSame(1, DB::table('crm_follow_ups')->where('visit_id', 'vs-test')->count());
        $row = $this->row($cust);
        $this->assertSame(['kunjungan', 'panas', '2026-12-23'], [$row['last_method'], $row['last_result'], $row['last_on']]);
    }

    public function test_sales_only_reach_their_own_customers_and_input_is_checked(): void
    {
        $other = $this->mine('u-fajar');
        $this->getJson('/demo/followups')->assertUnauthorized();

        $this->login('ricky');
        $this->assertNotContains($other, array_column($this->getJson('/demo/followups')->json('customers'), 'id'));
        $this->getJson("/demo/followups/$other")->assertNotFound();
        $this->putJson("/demo/followups/$other/tier", ['tier' => 'gold'])->assertNotFound();
        $this->postJson('/demo/followups', ['cust' => $other, 'method' => 'wa', 'result' => 'deal'])->assertNotFound();

        $cust = $this->mine();
        $this->postJson('/demo/followups', ['cust' => $cust, 'method' => 'kunjungan', 'result' => 'deal'])->assertUnprocessable();
        $this->postJson('/demo/followups', ['cust' => $cust, 'method' => 'wa', 'result' => 'deal', 'next_on' => '2026-12-23'])->assertUnprocessable();
        $this->putJson("/demo/followups/$cust/tier", ['tier' => 'diamond'])->assertUnprocessable();

        DB::table('crm_role_access')->insert(['role' => 'sales', 'page' => 'followup', 'level' => 'view']);
        Access::forget();
        $this->postJson('/demo/followups', ['cust' => $cust, 'method' => 'wa', 'result' => 'deal'])->assertForbidden();
        Access::forget();
    }

    public function test_customer_list_shows_and_filters_trophies(): void
    {
        $this->login('ricky');
        $cust = $this->mine();
        $this->putJson("/demo/followups/$cust/tier", ['tier' => 'gold'])->assertOk();

        $this->getJson('/demo/customers?tier=gold')->assertOk()->assertJsonPath('total', 1)
            ->assertJsonPath('data.0.id', $cust)->assertJsonPath('data.0.tier', 'gold');
        $this->getJson('/demo/customers?tier=none')->assertOk()->assertJsonPath('total', 4);
    }

    public function test_recommendations_explain_a_broken_order_pattern(): void
    {
        $this->login('ricky');
        $cust = $this->mine();
        DB::table('crm_orders')->delete();
        $this->getJson('/demo/followups')->assertOk()->assertJsonPath('recommendations', []);

        $orders = [];
        foreach (['2026-10-10', '2026-10-20', '2026-10-30', '2026-11-09'] as $i => $day) {
            $orders[] = ['id' => "o-$i", 'no' => "SO-T$i", 'cust' => $cust, 'sales' => 'u-rudi', 'tgl' => $day, 'status' => 'selesai', 'bayar' => 'cash',
                'items' => [['pid' => 'p1', 'sku' => 'X', 'n' => 'MCB 16A', 'brand' => 'Siemens', 'kat' => 'MCB', 'q' => 5, 'list' => 1000, 'd' => 0, 'h' => 1000]]];
        }
        CrmOrder::applyChanges($orders, []);

        $this->getJson('/demo/followups')->assertOk()->assertJsonCount(1, 'recommendations')
            ->assertJsonPath('recommendations.0.id', $cust)
            ->assertJsonPath('recommendations.0.reasons.0', 'Biasanya order tiap 10 hari, sekarang sudah 44 hari')
            ->assertJsonPath('recommendations.0.offer', ['MCB 16A']);

        // Setelah dihubungi, tidak disarankan lagi.
        $this->postJson('/demo/followups', ['cust' => $cust, 'method' => 'wa', 'result' => 'hangat'])->assertCreated();
        $this->getJson('/demo/followups')->assertJsonPath('recommendations', []);
    }

    public function test_owner_sees_team_totals(): void
    {
        $cust = $this->mine();
        $this->login('ricky');
        $this->postJson('/demo/followups', ['cust' => $cust, 'method' => 'wa', 'result' => 'deal'])->assertCreated();
        $this->getJson('/demo/followups')->assertJsonPath('team', null);

        $this->login('owner1');
        $team = collect($this->getJson('/demo/followups')->assertOk()->assertJsonCount(3, 'team')->json('team'))->firstWhere('id', 'u-rudi');
        $this->assertSame([['wa' => 1], 1], [$team['methods'], $team['deals']]);
    }

    public function test_daily_command_fills_the_bell_and_pushes_once_without_customer_names(): void
    {
        $user = $this->login('ricky');
        $cust = $this->mine();
        $this->putJson("/demo/followups/$cust/tier", ['tier' => 'platinum'])->assertOk();
        $this->getJson('/demo/alerts')->assertOk()->assertJsonPath('counts.followup_due', 1);

        $this->mock(PushSender::class, fn (MockInterface $mock) => $mock->shouldReceive('send')->once()
            ->withArgs(fn ($id, $message) => $id === $user->id && $message['title'] === '1 pelanggan perlu di-follow-up hari ini' && $message['body'] === '1 Platinum')
            ->andReturn(1));
        $this->artisan('crm:notify-followups')->assertExitCode(0);
        $this->artisan('crm:notify-followups')->assertExitCode(0);

        $this->getJson('/demo/notifications')->assertOk()->assertJsonCount(1, 'items')->assertJsonPath('unread', 1);
        $this->postJson('/demo/notifications/read')->assertNoContent();
        $this->getJson('/demo/notifications')->assertJsonPath('unread', 0);
    }

    public function test_push_devices_belong_to_the_last_login_and_only_known_services_are_allowed(): void
    {
        $device = ['endpoint' => 'https://fcm.googleapis.com/fcm/send/abc', 'keys' => ['p256dh' => 'BKey_-', 'auth' => 'Auth_-']];
        $this->postJson('/demo/push', $device)->assertUnauthorized();

        $this->login('ricky');
        foreach (['http://fcm.googleapis.com/x', 'https://127.0.0.1/x', 'https://fcm.googleapis.com.evil.test/x', 'https://evilfcm.googleapis.com/x', 'https://fcm.googleapis.com:8443/x'] as $bad) {
            $this->postJson('/demo/push', ['endpoint' => $bad] + $device)->assertUnprocessable();
        }
        $this->postJson('/demo/push', $device)->assertNoContent();

        $next = $this->login('erpis');
        $this->postJson('/demo/push', $device)->assertNoContent();
        $this->assertSame([$next->id], DB::table('crm_push_subscriptions')->pluck('user_id')->all());

        $this->login('ricky');
        $this->deleteJson('/demo/push', ['endpoint' => $device['endpoint']])->assertNoContent();
        $this->assertDatabaseCount('crm_push_subscriptions', 1);
    }

    public function test_password_changes_drop_push_devices_and_owner_sees_who_has_none(): void
    {
        $device = ['endpoint' => 'https://fcm.googleapis.com/fcm/send/hp', 'keys' => ['p256dh' => 'BKey_-', 'auth' => 'Auth_-']];
        $this->login('ricky');
        $this->postJson('/demo/push', $device)->assertNoContent();

        $this->login('owner1');
        $devices = fn () => collect($this->getJson('/demo/followups')->json('team'))->pluck('devices', 'id');
        $this->assertSame([true, false], [$devices()['u-rudi'], $devices()->except('u-rudi')->contains(true)]);

        $password = 'Kunci-Baru-2026!';
        $this->postJson('/demo/users/u-rudi/password', ['password' => $password, 'password_confirmation' => $password])->assertNoContent();
        $this->assertDatabaseCount('crm_push_subscriptions', 0);
        $this->assertFalse($devices()['u-rudi']);
    }

    public function test_check_ins_do_not_use_up_the_password_change_limit(): void
    {
        $this->login('ricky');
        $cust = $this->mine();
        foreach (range(1, 7) as $i) {
            $this->postJson('/demo/followups', ['cust' => $cust, 'method' => 'wa', 'result' => 'hangat'])->assertCreated();
        }
        $this->postJson('/demo/password', [])->assertUnprocessable();
    }

    public function test_seeded_visits_are_in_the_history_of_a_new_install(): void
    {
        $visits = collect(json_decode(DB::table('crm_demo_states')->value('payload'), true)['visits']);
        FollowUp::syncVisits($visits->all());

        $this->assertSame($visits->where('status', 'selesai')->whereNotNull('cust')->count(), DB::table('crm_follow_ups')->count());
        $this->assertContains('crm_follow_ups', DemoData::DATA_TABLES);
    }
}
