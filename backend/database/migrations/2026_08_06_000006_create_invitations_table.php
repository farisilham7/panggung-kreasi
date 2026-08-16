<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('invitations', function (Blueprint $table) {

            $table->id();

            $table->foreignId('student_id')
                  ->constrained()
                  ->cascadeOnDelete();

            $table->string('token')
                  ->unique();

            $table->string('barcode')
                  ->nullable();

            $table->string('qr_code')
                  ->nullable();

            $table->enum('attendance', [
                'Menunggu',
                'Hadir',
                'Ditolak',
            ])->default('Menunggu');

            $table->timestamp('registered_at')
                  ->nullable();

            $table->text('note')
                  ->nullable();

            $table->timestamps();

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('invitations');
    }
};