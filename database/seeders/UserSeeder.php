<?php

namespace Database\Seeders;

use App\Enums\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create admin
        User::create([
            'name' => 'Admin',
            'email' => 'admin@skansaji.com',
            'password' => Hash::make('password'),
            'role' => Role::Admin,
        ]);

        // Create teacher
        User::create([
            'name' => 'Teacher',
            'email' => 'teacher@skansaji.com',
            'password' => Hash::make('password'),
            'role' => Role::Teacher,
        ]);

        // Create class users with stores
        $classUsers = User::factory(5)->class()->create();
        foreach ($classUsers as $user) {
            \App\Models\Store::factory()->create([
                'user_id' => $user->id,
                'class_name' => fake()->company().' Class',
            ]);
        }

        // Create buyer users
        User::factory(10)->buyer()->create();
    }
}
