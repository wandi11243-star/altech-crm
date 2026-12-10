<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Baris yang tidak ada memakai akses awal di App\Support\Access.
        Schema::create('crm_role_access', function (Blueprint $table) {
            $table->string('role', 32);
            $table->string('page', 32);
            $table->string('level', 8);
            $table->primary(['role', 'page']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('crm_role_access');
    }
};
