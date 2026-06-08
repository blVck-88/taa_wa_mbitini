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

        // Create roles and assign existing permissions
        $role1 = \Spatie\Permission\Models\Role::firstOrCreate(['name' => 'Super Admin']);
        // gets all permissions via Gate::before rule; see AuthServiceProvider

        $role2 = \Spatie\Permission\Models\Role::firstOrCreate(['name' => 'Content Manager']);
        // If you had permissions to sync: $role2->syncPermissions([...]);

        $role3 = \Spatie\Permission\Models\Role::firstOrCreate(['name' => 'Editor']);
        // $role3->syncPermissions([...]);

        $role4 = \Spatie\Permission\Models\Role::firstOrCreate(['name' => 'Viewer']);
    }
}
