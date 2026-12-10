<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        if (! app()->environment('local', 'testing')) {
            throw new \RuntimeException('Seeder demo hanya tersedia untuk lingkungan lokal dan testing.');
        }

        $json = file_get_contents(__DIR__.'/demo.json');
        $data = json_decode($json, true, flags: JSON_THROW_ON_ERROR);

        DB::transaction(function () use ($json, $data) {
            foreach ($data['users'] as $account) {
                $query = DB::table('users')->where('crm_id', $account['id']);
                if ($query->exists()) {
                    continue;
                }

                DB::table('users')->insert([
                    'crm_id' => $account['id'],
                    'name' => $account['nama'],
                    'username' => $account['user'],
                    'email' => $account['user'].'@altech.example',
                    'role' => $account['role'],
                    'password' => Hash::make('AltechDemo123!'),
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            DB::table('crm_demo_states')->insertOrIgnore(['id' => 1, 'payload' => $json]);
        });
    }
}
