<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Akun panitia default (FR-01). Ganti password ini setelah login
     * pertama kali di lingkungan produksi.
     */
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@panggungkreasi.id'],
            [
                'name' => 'Administrator',
                'password' => Hash::make('panggungkreasi2026'),
            ]
        );
    }
}
