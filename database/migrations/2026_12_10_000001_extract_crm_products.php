<?php

use App\Models\CrmProduct;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('crm_products')) {
            Schema::create('crm_products', function (Blueprint $table) {
                $table->string('id', 64)->primary();
                $table->string('sku', 150)->unique();
                $table->string('nama');
                $table->string('brand', 150);
                $table->string('kat', 150);
                $table->string('jenis', 150);
                $table->text('spek')->nullable();
                $table->string('satuan', 64);
                $table->bigInteger('harga');
                $table->integer('stok');
                $table->integer('min');
                $table->unsignedInteger('position')->index();
                $table->index(['brand', 'position']);
                $table->index(['brand', 'kat', 'position']);
                $table->index(['brand', 'kat', 'jenis', 'position']);
            });
        }

        DB::transaction(function () {
            $snapshot = DB::table('crm_demo_states')->lockForUpdate()->find(1);
            if (! $snapshot) {
                return;
            }
            $state = json_decode($snapshot->payload, true, flags: JSON_THROW_ON_ERROR);
            if (! array_key_exists('products', $state)) {
                return;
            }

            CrmProduct::replaceCatalog($state['products']);
            unset($state['products']);
            DB::table('crm_demo_states')->where('id', 1)->update([
                'payload' => json_encode($state, JSON_THROW_ON_ERROR),
                'version' => $snapshot->version + 1,
            ]);
        });
    }

    public function down(): void
    {
        DB::transaction(function () {
            $snapshot = DB::table('crm_demo_states')->lockForUpdate()->find(1);
            if (! $snapshot) {
                return;
            }

            $state = json_decode($snapshot->payload, true, flags: JSON_THROW_ON_ERROR);
            $state['products'] = CrmProduct::query()->orderBy('position')->get(CrmProduct::FIELDS)->toArray();
            DB::table('crm_demo_states')->where('id', 1)->update([
                'payload' => json_encode($state, JSON_THROW_ON_ERROR),
                'version' => $snapshot->version + 1,
            ]);
        });

        Schema::dropIfExists('crm_products');
    }
};
