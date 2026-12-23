<?php

use App\Models\User;
use App\Support\DemoData;
use App\Support\FollowUp;
use App\Support\PushSender;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schedule;

Artisan::command('crm:install {--password-stdin : Baca kata sandi awal dari input standar}', function () {
    if (DemoData::isInstalled()) {
        $this->info('Data CRM sudah terpasang. Tidak ada yang diubah.');

        return 0;
    }

    $password = $this->option('password-stdin')
        ? trim((string) stream_get_contents(STDIN))
        : (string) env('CRM_INITIAL_PASSWORD', '');
    if ($problem = DemoData::passwordProblem($password)) {
        $this->error('Kata sandi awal (CRM_INITIAL_PASSWORD atau --password-stdin) ditolak: '.$problem);

        return 1;
    }

    DemoData::install($password);
    $this->info('Data awal dan akun terpasang. Segera ganti kata sandi setiap akun.');

    return 0;
})->purpose('Isi data awal dan akun CRM satu kali (hanya jika database masih kosong)');

Artisan::command('crm:reset-passwords {--password-stdin : Baca kata sandi baru dari input standar}', function () {
    $password = $this->option('password-stdin')
        ? trim((string) stream_get_contents(STDIN))
        : (string) env('CRM_INITIAL_PASSWORD', '');
    if ($problem = DemoData::passwordProblem($password)) {
        $this->error('Kata sandi baru ditolak: '.$problem);

        return 1;
    }

    $count = DemoData::resetPasswords($password);
    $this->info("Kata sandi {$count} akun diganti. Semua sesi login dikeluarkan.");

    return 0;
})->purpose('Ganti kata sandi semua akun CRM sekaligus dan keluarkan semua sesi');

Artisan::command('crm:wipe-data {--force : Wajib, tanda bahwa penghapusan memang disengaja}', function () {
    if (! $this->option('force')) {
        $this->error('Perintah ini menghapus SEMUA data CRM (pelanggan, order, invoice, katalog, dll.). Jalankan dengan --force.');

        return 1;
    }

    $result = DemoData::wipe();
    foreach ($result['counts'] as $name => $count) {
        $this->line("  {$name}: {$count} dihapus");
    }
    $this->info('Data CRM dikosongkan. Akun login, pengaturan, dan hak akses tetap ada.');
    $this->info('Backup sebelum dihapus: '.$result['backup']);

    return 0;
})->purpose('Kosongkan semua data CRM, sisakan akun, pengaturan, dan hak akses');

Artisan::command('crm:notify-followups', function (PushSender $push) {
    $today = today()->toDateString();
    foreach (User::query()->whereNotNull('crm_id')->get() as $user) {
        $key = ['user_id' => $user->id, 'day' => $today];
        // Sudah terkirim hari ini: menjalankan ulang tidak mengirim dobel.
        if (DB::table('crm_notifications')->where($key)->whereNotNull('pushed_at')->exists()) {
            continue;
        }
        if (! $digest = FollowUp::digest($user)) {
            continue;
        }
        DB::table('crm_notifications')->updateOrInsert($key, $digest);
        $sent = $push->send($user->id, $digest + ['go' => 'followup']);
        if ($sent) {
            DB::table('crm_notifications')->where($key)->update(['pushed_at' => now()]);
        }
        $this->line("{$user->username}: {$digest['title']} ({$sent} perangkat)");
    }

    return 0;
})->purpose('Kirim ringkasan follow-up hari ini ke lonceng dan HP setiap pengguna');

// Butuh cron di server: lihat README, bagian Follow-up & notifikasi.
Schedule::command('crm:notify-followups')->dailyAt('08:00')->withoutOverlapping();
