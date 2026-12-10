<?php

use App\Models\CrmOrder;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('crm_orders')) {
            Schema::create('crm_orders', function (Blueprint $table) {
                $table->string('id', 64)->primary();
                $table->string('no', 64)->unique();
                $table->string('cust', 64)->index();
                $table->string('sales', 64)->nullable();
                $table->date('tgl');
                $table->string('status', 64);
                $table->string('bayar', 32)->nullable();
                $table->string('proyek')->nullable();
                $table->boolean('ppn')->default(false);
                $table->unsignedSmallInteger('ppnRate')->nullable();
                $table->json('details');
                $table->unsignedInteger('position');
                $table->index(['status', 'tgl']);
                $table->index(['sales', 'tgl']);
            });
            Schema::create('crm_order_items', function (Blueprint $table) {
                $table->id();
                $table->string('order_id', 64);
                $table->unsignedSmallInteger('position');
                $table->string('pid', 64)->nullable();
                $table->string('sku', 150);
                $table->string('n');
                $table->string('brand', 150);
                $table->string('kat', 150)->nullable();
                $table->integer('q');
                $table->bigInteger('list');
                $table->decimal('d', 6, 2);
                $table->bigInteger('h');
                $table->foreign('order_id')->references('id')->on('crm_orders')->cascadeOnDelete();
                $table->index(['order_id', 'position']);
            });
        }

        DB::transaction(function () {
            $row = DB::table('crm_demo_states')->lockForUpdate()->find(1);
            if (! $row) {
                return;
            }
            $state = json_decode($row->payload, true, flags: JSON_THROW_ON_ERROR);
            if (! array_key_exists('orders', $state)) {
                return;
            }
            CrmOrder::replaceOrders($state['orders']);
            unset($state['orders']);
            $this->saveState($state, $row->version);
        });
    }

    public function down(): void
    {
        DB::transaction(function () {
            $row = DB::table('crm_demo_states')->lockForUpdate()->find(1);
            if ($row) {
                $state = json_decode($row->payload, true, flags: JSON_THROW_ON_ERROR);
                $state['orders'] = CrmOrder::snapshot();
                $this->saveState($state, $row->version);
            }
        });
        Schema::dropIfExists('crm_order_items');
        Schema::dropIfExists('crm_orders');
    }

    private function saveState(array $state, int $version): void
    {
        DB::table('crm_demo_states')->where('id', 1)->update([
            'payload' => json_encode($state, JSON_THROW_ON_ERROR),
            'version' => $version + 1,
        ]);
    }
};
