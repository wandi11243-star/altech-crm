<?php

use App\Support\DemoData;
use Illuminate\Support\Facades\Artisan;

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
