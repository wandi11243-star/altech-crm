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
    if (strlen($password) < 12) {
        $this->error('Kata sandi awal (CRM_INITIAL_PASSWORD atau --password-stdin) wajib diisi, minimal 12 karakter.');

        return 1;
    }

    DemoData::install($password);
    $this->info('Data awal dan akun terpasang. Segera ganti kata sandi setiap akun.');

    return 0;
})->purpose('Isi data awal dan akun CRM satu kali (hanya jika database masih kosong)');
