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
