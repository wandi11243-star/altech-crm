<?php

namespace App\Support;

use App\Models\CrmCustomer;
use App\Models\CrmOrder;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

/**
 * Jadwal follow-up pelanggan: piala menentukan jarak hari, check-in terakhir menentukan mulai hitungnya.
 */
class FollowUp
{
    /** Piala dan jarak follow-up bawaan (hari). Jaraknya bisa diubah di Pengaturan → Piala & Notif. */
    public const TIERS = ['platinum' => 1, 'gold' => 7, 'silver' => 14, 'bronze' => 30];

    /** Cara check-in yang dicatat langsung. Kunjungan masuk lewat check-out di menu Kunjungan. */
    public const REMOTE_METHODS = ['wa', 'telp', 'email'];

    /** Sama dengan HASIL di crm-demo.js. */
    public const RESULTS = ['deal', 'janji', 'panas', 'hangat', 'dingin', 'tidak'];

    /** @return array<string, int> piala → jarak hari */
    public static function intervals(): array
    {
        // Hanya bagian piala yang dibaca; dokumen utuhnya besar karena memuat foto kunjungan.
        $saved = json_decode((string) DB::table('crm_demo_states')->where('id', 1)->value('payload->settings->piala'), true);
        $days = [];
        foreach (self::TIERS as $tier => $default) {
            $value = (int) ($saved[$tier] ?? 0);
            $days[$tier] = $value >= 1 && $value <= 365 ? $value : $default;
        }

        return $days;
    }

    /** Sales hanya melihat pelanggan yang PIC-nya dia; peran lain melihat semua. */
    public static function customersFor(User $user)
    {
        return CrmCustomer::query()->when($user->role === 'sales', fn ($q) => $q->where('pic', $user->crm_id));
    }

    /**
     * Status follow-up semua pelanggan yang tidak nonaktif dalam jangkauan pengguna.
     *
     * @return Collection<int, array<string, mixed>>
     */
    public static function board(User $user): Collection
    {
        $days = self::intervals();
        $today = CarbonImmutable::today();
        $states = DB::table('crm_follow_states')->get()->keyBy('cust');

        return self::customersFor($user)->where('status', '!=', 'nonaktif')->orderBy('position')->get()
            ->map(function (CrmCustomer $c) use ($states, $days, $today) {
                $state = $states->get($c->id);
                $due = self::dueOn($state, $days);

                return [
                    'id' => $c->id,
                    'nama' => $c->nama,
                    'area' => $c->area,
                    'kontak' => $c->kontak,
                    'hp' => $c->details['hp'] ?? '',
                    'email' => $c->details['email'] ?? '',
                    'pic' => $c->pic,
                    'status' => $c->status,
                    'tier' => $state?->tier,
                    'last_on' => self::day($state?->last_on),
                    'last_method' => $state?->last_method,
                    'last_result' => $state?->last_result,
                    'promise_on' => self::day($state?->promise_on),
                    'due_on' => $due?->toDateString(),
                    // 0 = jatuh tempo hari ini, positif = terlambat sekian hari, negatif = masih nanti.
                    'late' => $due ? (int) $due->diffInDays($today) : null,
                ];
            })->toBase();
    }

    /** Yang harus dihubungi hari ini: piala tertinggi dulu, lalu yang paling lama terlambat. */
    public static function due(Collection $board): Collection
    {
        $rank = array_flip(array_keys(self::TIERS));

        return $board->filter(fn ($c) => $c['late'] !== null && $c['late'] >= 0)
            ->sort(fn ($a, $b) => [$rank[$a['tier']] ?? 9, -$a['late']] <=> [$rank[$b['tier']] ?? 9, -$b['late']])
            ->values();
    }

    /** Tanggal janji menang atas jadwal piala; pelanggan tanpa piala dan tanpa janji tidak dijadwalkan. */
    private static function dueOn(?object $state, array $days): ?CarbonImmutable
    {
        if ($state?->promise_on) {
            return CarbonImmutable::parse($state->promise_on)->startOfDay();
        }
        if (! $state?->tier) {
            return null;
        }

        return $state->last_on
            ? CarbonImmutable::parse($state->last_on)->startOfDay()->addDays($days[$state->tier])
            : CarbonImmutable::parse($state->tier_on)->startOfDay();
    }

    private static function day(?string $value): ?string
    {
        return $value ? substr($value, 0, 10) : null;
    }

    public static function record(string $cust, string $sales, string $method, string $result, ?string $note, ?string $nextOn): void
    {
        DB::transaction(function () use ($cust, $sales, $method, $result, $note, $nextOn) {
            DB::table('crm_follow_ups')->insert([
                'cust' => $cust, 'sales' => $sales, 'method' => $method, 'result' => $result,
                'note' => $note, 'next_on' => $nextOn, 'at' => now(),
            ]);
            self::refresh([$cust]);
        });
    }

    /**
     * Kunjungan yang sudah check-out dicatat sebagai follow-up. Aman dipanggil berulang.
     *
     * @param  list<array<string, mixed>>  $visits
     * @param  list<array<string, mixed>>  $before  isi sebelum disimpan, supaya hanya yang berubah yang ditulis
     */
    public static function syncVisits(array $visits, array $before = []): void
    {
        $before = array_column($before, null, 'id');
        $rows = [];
        foreach ($visits as $visit) {
            $id = $visit['id'] ?? null;
            if (! $id || empty($visit['cust']) || ($visit['status'] ?? '') !== 'selesai' || ($before[$id] ?? null) == $visit) {
                continue;
            }
            $ms = $visit['cout']['ms'] ?? $visit['cin']['ms'] ?? null;
            $next = $visit['next']['tgl'] ?? null;
            $rows[] = [
                'visit_id' => $id,
                'cust' => $visit['cust'],
                'sales' => $visit['sales'] ?? null,
                'method' => 'kunjungan',
                'result' => in_array($visit['hasil'] ?? '', self::RESULTS, true) ? $visit['hasil'] : null,
                'note' => mb_substr((string) ($visit['catatan'] ?? ''), 0, 2000) ?: null,
                'next_on' => is_string($next) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $next) ? $next : null,
                'at' => is_numeric($ms)
                    ? CarbonImmutable::createFromTimestampMs($ms, config('app.timezone'))->toDateTimeString()
                    : ($visit['tgl'] ?? now()->toDateString()).' 12:00:00',
            ];
        }
        foreach (array_chunk($rows, 100) as $batch) {
            DB::table('crm_follow_ups')->upsert($batch, ['visit_id'], ['cust', 'sales', 'result', 'note', 'next_on', 'at']);
        }
        self::refresh(array_values(array_unique(array_column($rows, 'cust'))));
    }

    /** Hitung ulang kontak terakhir dari riwayat, supaya kunjungan lama tidak menimpa kontak yang lebih baru. */
    private static function refresh(array $customers): void
    {
        foreach ($customers as $cust) {
            $last = DB::table('crm_follow_ups')->where('cust', $cust)->orderByDesc('at')->orderByDesc('id')->first();
            DB::table('crm_follow_states')->updateOrInsert(['cust' => $cust], [
                'last_on' => self::day($last?->at),
                'last_method' => $last?->method,
                'last_result' => $last?->result,
                'promise_on' => self::day($last?->next_on),
            ]);
        }
    }

    public static function setTier(string $cust, string $tier, ?string $reason, string $by): void
    {
        DB::transaction(function () use ($cust, $tier, $reason, $by) {
            $from = DB::table('crm_follow_states')->where('cust', $cust)->lockForUpdate()->value('tier');
            if ($from === $tier) {
                return;
            }
            DB::table('crm_follow_states')->updateOrInsert(['cust' => $cust], ['tier' => $tier, 'tier_on' => today()->toDateString()]);
            DB::table('crm_tier_logs')->insert(['cust' => $cust, 'from' => $from, 'to' => $tier, 'reason' => $reason, 'by' => $by, 'at' => now()]);
        });
    }

    /**
     * Langganan lama yang sebaiknya dihubungi, dibaca dari riwayat Sales Order setahun terakhir.
     *
     * @return Collection<int, array<string, mixed>>
     */
    public static function recommendations(Collection $board): Collection
    {
        $today = CarbonImmutable::today();
        $active = $board->where('status', 'aktif');
        $orders = CrmOrder::query()->with('items')->whereIn('cust', $active->pluck('id'))->where('status', '!=', 'batal')
            ->where('tgl', '>=', $today->subYear()->toDateString())->orderBy('tgl')->get()->toBase()->groupBy('cust');

        return $active->map(fn (array $c) => self::recommend($c, $orders->get($c['id'], collect()), $today))
            ->filter()->sortByDesc('score')->take(20)->values();
    }

    private static function recommend(array $c, Collection $history, CarbonImmutable $today): ?array
    {
        $contactAge = $c['last_on'] ? (int) CarbonImmutable::parse($c['last_on'])->diffInDays($today) : null;
        // Baru saja dihubungi atau sudah ada janji ke depan: tidak perlu disarankan lagi.
        if ($history->isEmpty() || ($contactAge !== null && $contactAge < 7) || ($c['promise_on'] && $c['late'] < 0)) {
            return null;
        }

        $reasons = [];
        $score = 0;
        $dates = $history->pluck('tgl')->map(fn ($d) => substr($d, 0, 10))->unique()->values();
        $since = (int) CarbonImmutable::parse($dates->last())->diffInDays($today);
        $gaps = $dates->sliding(2)->map(fn ($pair) => (int) CarbonImmutable::parse($pair->first())->diffInDays($pair->last()));
        // Pola order baru dianggap terbaca setelah 3 kali order.
        $usual = $dates->count() >= 3 ? (int) round($gaps->median()) : null;
        if ($usual !== null && $since >= 7 && $since > $usual * 1.25) {
            $reasons[] = "Biasanya order tiap {$usual} hari, sekarang sudah {$since} hari";
            $score += 50 + min(50, intdiv(10 * $since, max(1, $usual)));
        } elseif ($since > 30) {
            $reasons[] = "Sudah {$since} hari tidak order";
            $score += 50;
        }

        $spent = fn (int $from, int $to) => $history
            ->filter(fn (CrmOrder $o) => substr($o->tgl, 0, 10) > $today->subDays($from)->toDateString()
                && substr($o->tgl, 0, 10) <= $today->subDays($to)->toDateString())
            ->sum(fn (CrmOrder $o) => $o->items->sum(fn ($i) => $i->q * $i->h));
        $before = $spent(180, 90);
        $drop = $before > 0 ? (int) round(100 - $spent(90, 0) / $before * 100) : 0;
        if ($drop >= 40) {
            $reasons[] = "Belanja 3 bulan terakhir turun {$drop}%";
            $score += 40;
        }
        if ($contactAge === null || $contactAge > 30) {
            $reasons[] = $contactAge === null ? 'Belum pernah di-follow-up' : "Tidak dihubungi {$contactAge} hari";
            $score += 20;
        }

        return $reasons ? $c + [
            'reasons' => $reasons,
            'score' => $score,
            'offer' => $history->flatMap(fn (CrmOrder $o) => $o->items->all())->groupBy('n')->map(fn ($i) => $i->sum('q'))
                ->sortDesc()->keys()->take(2)->values(),
        ] : null;
    }

    /** Ringkasan 30 hari per sales untuk Owner dan Admin. */
    public static function team(Collection $board): Collection
    {
        $logs = DB::table('crm_follow_ups')->where('at', '>=', today()->subDays(29))
            ->selectRaw('sales, method, count(*) as total, sum(case when result = ? then 1 else 0 end) as deals', ['deal'])
            ->groupBy('sales', 'method')->get()->groupBy('sales');
        $devices = DB::table('crm_push_subscriptions')->distinct()->pluck('user_id')->flip();

        return User::query()->where('role', 'sales')->whereNotNull('crm_id')->orderBy('name')->get()->toBase()
            ->map(function (User $u) use ($logs, $board, $devices) {
                $mine = $board->where('pic', $u->crm_id);
                $rows = $logs->get($u->crm_id, collect());

                return [
                    'id' => $u->crm_id,
                    'nama' => $u->name,
                    'customers' => $mine->count(),
                    'no_tier' => $mine->whereNull('tier')->count(),
                    'due' => self::due($mine)->count(),
                    'late' => $mine->filter(fn ($c) => ($c['late'] ?? 0) > 0)->count(),
                    'methods' => (object) $rows->pluck('total', 'method')->map(fn ($n) => (int) $n)->all(),
                    'deals' => (int) $rows->sum('deals'),
                    'devices' => $devices->has($u->id),
                ];
            });
    }

    /** Isi notifikasi harian, atau null bila tidak ada yang perlu diberitahukan. */
    public static function digest(User $user): ?array
    {
        if (! Access::can($user, 'followup')) {
            return null;
        }
        $due = self::due(self::board($user));
        $late = $due->where('late', '>', 0)->count();

        if ($user->role !== 'sales') {
            // Atasan cukup diberi tahu bila ada yang terlambat.
            return $late ? [
                'title' => "{$late} follow-up tim terlambat",
                'body' => 'Buka Follow-up Pelanggan untuk melihat sales dan pelanggannya.',
            ] : null;
        }
        if ($due->isEmpty()) {
            return null;
        }
        $parts = [];
        foreach (array_keys(self::TIERS) as $tier) {
            if ($n = $due->where('tier', $tier)->count()) {
                $parts[] = $n.' '.ucfirst($tier);
            }
        }
        if ($n = $due->whereNull('tier')->count()) {
            $parts[] = $n.' janji';
        }

        // Nama pelanggan sengaja tidak ditulis karena notifikasi terlihat di layar kunci.
        return [
            'title' => $due->count().' pelanggan perlu di-follow-up hari ini',
            'body' => implode(', ', $parts).($late ? " · {$late} terlambat" : ''),
        ];
    }
}
