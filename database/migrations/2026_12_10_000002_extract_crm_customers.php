<?php

use App\Models\CrmCustomer;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('crm_customers')) {
            Schema::create('crm_customers', function (Blueprint $table) {
                $table->string('id', 64)->primary();
                $table->string('nama');
                $table->string('pic', 64)->nullable();
                $table->string('kontak')->nullable();
                $table->string('tipe')->nullable();
                $table->string('area')->nullable();
                $table->string('grup')->nullable();
                $table->string('status', 64);
                $table->bigInteger('limit')->default(0);
                $table->integer('top')->default(0);
                $table->json('details');
                $table->unsignedInteger('position')->index();
                $table->index(['pic', 'position']);
            });
        }

        DB::transaction(function () {
            $row = DB::table('crm_demo_states')->lockForUpdate()->find(1);
            if (! $row) {
                return;
            }
            $state = json_decode($row->payload, true, flags: JSON_THROW_ON_ERROR);
            if (! array_key_exists('customers', $state)) {
                return;
            }

            CrmCustomer::replaceCustomers($state['customers']);
            unset($state['customers']);
            $this->saveState($state, $row->version);
        });
    }

    public function down(): void
    {
        DB::transaction(function () {
            $row = DB::table('crm_demo_states')->lockForUpdate()->find(1);
            if (! $row) {
                return;
            }
            $state = json_decode($row->payload, true, flags: JSON_THROW_ON_ERROR);
            $state['customers'] = CrmCustomer::snapshot();
            $this->saveState($state, $row->version);
        });

        Schema::dropIfExists('crm_customers');
    }

    private function saveState(array $state, int $version): void
    {
        DB::table('crm_demo_states')->where('id', 1)->update([
            'payload' => json_encode($state, JSON_THROW_ON_ERROR),
            'version' => $version + 1,
        ]);
    }
};
