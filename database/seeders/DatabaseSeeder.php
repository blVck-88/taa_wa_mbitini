<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Call the roles seeder first
        $this->call(RolesAndPermissionsSeeder::class);

        // Create the Super Admin user
        $admin = User::firstOrCreate(
            ['email' => 'admin@taawambitini.com'],
            [
                'name' => 'System Administrator',
                'password' => bcrypt('password'), // default password
            ]
        );

        // Assign the role
        if (!$admin->hasRole('Super Admin')) {
            $admin->assignRole('Super Admin');
        }
    }
}
