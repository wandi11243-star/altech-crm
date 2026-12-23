<?php

use App\Support\FollowUp;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Riwayat semua follow-up: kunjungan, WhatsApp, telepon, dan email.
        Schema::create('crm_follow_ups', function (Blueprint $table) {
            $table->id();
            $table->string('cust', 64);
            $table->string('sales', 64)->nullable();
            $table->string('method', 16);
            $table->string('result', 16)->nullable();
            $table->text('note')->nullable();
            $table->date('next_on')->nullable();
            $table->dateTime('at');
            $table->string('visit_id', 64)->nullable()->unique();
            $table->index(['cust', 'at']);
            $table->index(['sales', 'at']);
        });

        // Piala dan kontak terakhir per pelanggan. Terpisah dari crm_customers karena
        // tabel itu ditulis ulang dari browser setiap kali data pelanggan disimpan.
        Schema::create('crm_follow_states', function (Blueprint $table) {
            $table->string('cust', 64)->primary();
            $table->string('tier', 16)->nullable()->index();
            $table->date('tier_on')->nullable();
            $table->date('last_on')->nullable();
            $table->string('last_method', 16)->nullable();
            $table->string('last_result', 16)->nullable();
            $table->date('promise_on')->nullable();
        });

        Schema::create('crm_tier_logs', function (Blueprint $table) {
            $table->id();
            $table->string('cust', 64)->index();
            $table->string('from', 16)->nullable();
            $table->string('to', 16)->nullable();
            $table->string('reason')->nullable();
            $table->string('by', 64)->nullable();
            $table->dateTime('at');
        });

        // Isi lonceng. Satu ringkasan per pengguna per hari.
        Schema::create('crm_notifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->date('day');
            $table->string('title');
            $table->string('body', 500);
            $table->dateTime('read_at')->nullable();
            $table->dateTime('pushed_at')->nullable();
            $table->unique(['user_id', 'day']);
        });

        // Perangkat yang mengizinkan notifikasi.
        Schema::create('crm_push_subscriptions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->char('endpoint_hash', 64)->unique();
            $table->text('endpoint');
            $table->string('p256dh');
            $table->string('auth');
            $table->dateTime('updated_at');
        });

        // Kunci VAPID dibuat otomatis sekali; kunci privat dienkripsi dengan APP_KEY.
        Schema::create('crm_push_keys', function (Blueprint $table) {
            $table->unsignedTinyInteger('id')->primary();
            $table->string('public_key');
            $table->text('private_key');
        });

        // Kunjungan yang sudah tercatat ikut masuk riwayat follow-up.
        $payload = DB::table('crm_demo_states')->where('id', 1)->value('payload');
        if ($payload) {
            FollowUp::syncVisits(json_decode($payload, true, flags: JSON_THROW_ON_ERROR)['visits'] ?? []);
        }
    }

    public function down(): void
    {
        foreach (['crm_push_keys', 'crm_push_subscriptions', 'crm_notifications', 'crm_tier_logs', 'crm_follow_states', 'crm_follow_ups'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
