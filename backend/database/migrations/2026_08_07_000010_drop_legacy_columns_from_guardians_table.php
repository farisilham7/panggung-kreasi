<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Menghapus kolom peninggalan arsitektur lama.
     * Data kehadiran & kode undangan sekarang sepenuhnya
     * dikelola lewat tabel `invitations` (lihat ERD-Database-Schema.md).
     */
    public function up(): void
    {
        Schema::table('guardians', function (Blueprint $table) {
            $table->dropColumn(['student_name', 'attendance', 'invitation_code']);
        });
    }

    public function down(): void
    {
        Schema::table('guardians', function (Blueprint $table) {
            $table->string('student_name')->nullable();
            $table->enum('attendance', ['Hadir', 'Menunggu'])->default('Menunggu');
            $table->string('invitation_code')->nullable();
        });
    }
};
