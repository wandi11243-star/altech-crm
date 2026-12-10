<?php

use App\Models\CrmInvoice;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::transaction(fn () => CrmInvoice::recalculate());
    }

    public function down(): void
    {
        // Sisa tagihan adalah data turunan; tidak ada yang perlu dikembalikan.
    }
};
