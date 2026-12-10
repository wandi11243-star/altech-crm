<?php

use App\Models\CrmInvoice;
use App\Models\CrmPayment;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('crm_invoices')) {
            Schema::create('crm_invoices', function (Blueprint $table) {
                $table->string('id', 64)->primary();
                $table->string('order', 64)->nullable()->index();
                $table->string('cust', 64);
                $table->bigInteger('jumlah')->default(0);
                $table->bigInteger('sisa')->default(0);
                $table->date('jto')->nullable();
                $table->date('giro')->nullable();
                $table->string('status', 32)->default('belum');
                $table->json('details');
                $table->unsignedInteger('position');
                $table->index(['sisa', 'jto']);
                $table->index(['cust', 'jto']);
            });
            Schema::create('crm_payments', function (Blueprint $table) {
                $table->string('id', 64)->primary();
                $table->string('cust', 64)->index();
                $table->string('inv', 64)->nullable()->index();
                $table->date('tgl');
                $table->bigInteger('jumlah')->default(0);
                $table->string('metode', 64)->nullable();
                $table->string('diterima', 64)->nullable();
                $table->string('status', 32)->default('pending');
                $table->string('verifiedBy', 64)->nullable();
                $table->json('details');
                $table->unsignedInteger('position');
                $table->index(['status', 'tgl']);
            });
        }

        DB::transaction(function () {
            $row = DB::table('crm_demo_states')->lockForUpdate()->find(1);
            if (! $row) {
                return;
            }
            $state = json_decode($row->payload, true, flags: JSON_THROW_ON_ERROR);
            if (! array_key_exists('invoices', $state) && ! array_key_exists('payments', $state)) {
                return;
            }
            CrmInvoice::replaceAll($state['invoices'] ?? []);
            CrmPayment::replaceAll($state['payments'] ?? []);
            unset($state['invoices'], $state['payments']);
            $this->saveState($state, $row->version);
        });
    }

    public function down(): void
    {
        DB::transaction(function () {
            $row = DB::table('crm_demo_states')->lockForUpdate()->find(1);
            if ($row) {
                $state = json_decode($row->payload, true, flags: JSON_THROW_ON_ERROR);
                $state['invoices'] = CrmInvoice::snapshot();
                $state['payments'] = CrmPayment::snapshot();
                $this->saveState($state, $row->version);
            }
        });
        Schema::dropIfExists('crm_payments');
        Schema::dropIfExists('crm_invoices');
    }

    private function saveState(array $state, int $version): void
    {
        DB::table('crm_demo_states')->where('id', 1)->update([
            'payload' => json_encode($state, JSON_THROW_ON_ERROR),
            'version' => $version + 1,
        ]);
    }
};
