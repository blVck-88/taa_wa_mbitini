<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class RolesAndPermissionsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Reset cached roles and permissions
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        // Create roles
        $superAdmin = \Spatie\Permission\Models\Role::create(['name' => 'Super Admin']);
        $contentManager = \Spatie\Permission\Models\Role::create(['name' => 'Content Manager']);
        $editor = \Spatie\Permission\Models\Role::create(['name' => 'Editor']);
        $viewer = \Spatie\Permission\Models\Role::create(['name' => 'Viewer']);
    }
}
