<?php

namespace Database\Seeders;

use App\Models\Shop;
use App\Models\User;
use App\Support\Acl;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call(RolesAndPermissionsSeeder::class);

        $users = [
            ['Super Admin', 'superadmin@example.com', Acl::ROLE_SUPER_ADMIN],
            ['Admin', 'admin@example.com', Acl::ROLE_ADMIN],
            ['Shop Owner', 'owner@example.com', Acl::ROLE_SHOP_OWNER],
            ['Customer', 'customer@example.com', Acl::ROLE_CUSTOMER],
        ];

        foreach ($users as [$name, $email, $role]) {
            User::updateOrCreate(
                ['email' => $email],
                ['name' => $name, 'password' => 'password', 'email_verified_at' => now()],
            )->syncRoles([$role]);
        }

        if (Shop::count() === 0) {
            $owner = User::where('email', 'owner@example.com')->first();
            Shop::factory()->count(12)->create(['owner_id' => $owner->id]);
        }
    }
}
