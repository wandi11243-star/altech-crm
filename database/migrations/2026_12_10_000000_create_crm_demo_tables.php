<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('username')->nullable()->unique();
            $table->string('crm_id')->nullable()->unique();
            $table->string('role')->nullable();
        });

        Schema::create('crm_demo_states', function (Blueprint $table) {
            $table->id();
            $table->json('payload');
            $table->unsignedInteger('version')->default(0);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('crm_demo_states');

        Schema::table('users', function (Blueprint $table) {
            $table->dropUnique(['username']);
            $table->dropUnique(['crm_id']);
            $table->dropColumn(['username', 'crm_id', 'role']);
        });
    }
};
