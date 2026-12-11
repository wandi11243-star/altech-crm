<?php

namespace Database\Seeders;

use App\Support\DemoData;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        if (! app()->environment('local', 'testing')) {
            throw new \RuntimeException('Seeder demo hanya tersedia untuk lingkungan lokal dan testing. Di server pakai: php artisan crm:install');
        }

        DemoData::install(DemoData::DEMO_PASSWORD);
    }
}
