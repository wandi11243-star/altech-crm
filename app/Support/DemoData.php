<?php

namespace App\Support;

use App\Models\CrmCustomer;
use App\Models\CrmInvoice;
use App\Models\CrmOrder;
use App\Models\CrmPayment;
use App\Models\CrmProduct;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

/**
 * Mengisi akun dan data awal dari database/seeders/demo.json.
 */
class DemoData
{
    /** Kata sandi akun demo lokal. Tertulis di repo, jadi tidak boleh dipakai di server. */
    public const DEMO_PASSWORD = 'AltechDemo123!';

    /** Alasan kata sandi ditolak untuk server, atau null bila boleh dipakai. */
    public static function passwordProblem(string $password, ?string $username = null, int $min = 12): ?string
    {
        if (strlen($password) < $min) {
            return "Kata sandi minimal {$min} karakter.";
        }
        if ($username !== null && strcasecmp($password, $username) === 0) {
            return 'Kata sandi tidak boleh sama dengan username.';
        }
        if (strcasecmp($password, self::DEMO_PASSWORD) === 0) {
            return 'Kata sandi demo (tertulis di kode) tidak boleh dipakai. Pilih kata sandi lain.';
        }

        return null;
    }

    /** Tabel data CRM yang dikosongkan oleh wipe(); urutan anak sebelum induk. */
    public const DATA_TABLES = ['crm_follow_ups', 'crm_follow_states', 'crm_tier_logs', 'crm_notifications', 'crm_order_items', 'crm_orders', 'crm_invoices', 'crm_payments', 'crm_customers', 'crm_products'];

    /** Bagian snapshot yang dipertahankan saat wipe(): akun, pengaturan, dan penomoran. */
    public const KEPT_STATE = ['users', 'settings', 'seq', 'me'];

    /** Penomoran dokumen setelah data dikosongkan (dokumen berikutnya: SO-1001, SJ-2001, dst.). */
    public const FRESH_SEQ = ['so' => 1001, 'sj' => 2001, 'inv' => 3001, 'trip' => 1001, 'qt' => 5001, 'grn' => 1, 'klm' => 1];

    /**
     * Kosongkan semua data CRM, sisakan akun login, pengaturan perusahaan, dan hak akses peran.
     * Sebelum menghapus, seluruh isi disimpan ke file JSON di storage/app/private/backups.
     *
     * @return array{backup: string, counts: array<string, int>}
     */
    public static function wipe(): array
    {
        return DB::transaction(function () {
            $row = DB::table('crm_demo_states')->lockForUpdate()->find(1);
            abort_unless($row, 503, 'Data CRM belum terpasang.');
            $state = json_decode($row->payload, true, flags: JSON_THROW_ON_ERROR);

            $backup = ['created_at' => now()->toIso8601String(), 'state' => $state, 'tables' => []];
            $counts = [];
            foreach (self::DATA_TABLES as $table) {
                $backup['tables'][$table] = DB::table($table)->get()->all();
                $counts[$table] = count($backup['tables'][$table]);
            }
            $dir = storage_path('app/private/backups');
            if (! is_dir($dir)) {
                mkdir($dir, 0700, true);
            }
            $file = $dir.'/sebelum-dikosongkan-'.now()->format('Ymd-His').'.json';
            file_put_contents($file, json_encode($backup, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE));
            chmod($file, 0600);

            foreach (self::DATA_TABLES as $table) {
                DB::table($table)->delete();
            }
            $fresh = array_intersect_key($state, array_flip(self::KEPT_STATE));
            foreach ($state as $key => $value) {
                if (! array_key_exists($key, $fresh)) {
                    $counts[$key] = is_array($value) ? count($value) : 1;
                    $fresh[$key] = is_array($value) && array_is_list($value) ? [] : $value;
                }
            }
            $fresh['seq'] = self::FRESH_SEQ;
            DB::table('crm_demo_states')->where('id', 1)->update([
                'payload' => json_encode($fresh, JSON_THROW_ON_ERROR),
                'version' => $row->version + 1,
            ]);

            return ['backup' => $file, 'counts' => $counts];
        });
    }

    /** Ganti kata sandi semua akun CRM dan keluarkan semua sesi yang sedang login. */
    public static function resetPasswords(string $password): int
    {
        return DB::transaction(function () use ($password) {
            $ids = DB::table('users')->whereNotNull('crm_id')->pluck('id');
            DB::table('users')->whereIn('id', $ids)->update([
                'password' => Hash::make($password),
                'remember_token' => null,
                'updated_at' => now(),
            ]);
            DB::table('sessions')->whereIn('user_id', $ids)->delete();

            return $ids->count();
        });
    }

    public static function isInstalled(): bool
    {
        return DB::table('crm_demo_states')->where('id', 1)->exists();
    }

    public static function install(string $password): void
    {
        $data = json_decode(file_get_contents(database_path('seeders/demo.json')), true, flags: JSON_THROW_ON_ERROR);
        $products = $data['products'];
        $customers = $data['customers'];
        $orders = $data['orders'];
        $invoices = $data['invoices'];
        $payments = $data['payments'];
        unset($data['products'], $data['customers'], $data['orders'], $data['invoices'], $data['payments']);

        DB::transaction(function () use ($data, $products, $customers, $orders, $invoices, $payments, $password) {
            $hash = Hash::make($password);
            foreach ($data['users'] as $account) {
                if (DB::table('users')->where('crm_id', $account['id'])->exists()) {
                    continue;
                }

                DB::table('users')->insert([
                    'crm_id' => $account['id'],
                    'name' => $account['nama'],
                    'username' => $account['user'],
                    'email' => $account['user'].'@altech.example',
                    'role' => $account['role'],
                    'password' => $hash,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            $accountsToRemove = DB::table('users')->whereNotIn('id', function ($query) use ($data) {
                $query->select('id')->from('users')->whereIn('crm_id', array_column($data['users'], 'id'));
            });
            $removedIds = (clone $accountsToRemove)->pluck('id');
            DB::table('sessions')->whereIn('user_id', $removedIds)->delete();
            DB::table('users')->whereIn('id', $removedIds)->delete();

            $created = DB::table('crm_demo_states')->insertOrIgnore([
                'id' => 1,
                'payload' => json_encode($data, JSON_THROW_ON_ERROR),
            ]);
            if ($created) {
                CrmProduct::replaceCatalog($products);
                CrmCustomer::replaceCustomers($customers);
                CrmOrder::replaceOrders($orders);
                CrmInvoice::replaceAll($invoices);
                CrmPayment::replaceAll($payments);
                CrmInvoice::recalculate();
                FollowUp::syncVisits($data['visits'] ?? []);
            }
            $row = DB::table('crm_demo_states')->lockForUpdate()->find(1);
            $state = json_decode($row->payload, true, flags: JSON_THROW_ON_ERROR);
            if ($state['users'] != $data['users']) {
                $state['users'] = $data['users'];
                DB::table('crm_demo_states')->where('id', 1)->update([
                    'payload' => json_encode($state, JSON_THROW_ON_ERROR),
                    'version' => $row->version + 1,
                ]);
            }
        });
    }
}
