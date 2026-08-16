<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class InvitationFactory extends Factory
{
    public function definition(): array
    {
        $guardian = fake()->name();

        $student = fake()->firstName() . ' ' . fake()->lastName();

        return [

            'guardian_name' => $guardian,

            'student_name' => $student,

            'token' => strtoupper(Str::random(8)),

            'barcode' => 'PK-' . fake()->unique()->numerify('2026-####'),

            'attendance' => fake()->randomElement([
                'Menunggu',
                'Hadir',
            ]),

            'registered_at' => fake()->boolean(60)
                ? fake()->dateTimeThisMonth()
                : null,

            'note' => fake()->optional()->sentence(),

        ];
    }
}