<?php

namespace Tests\Feature;

use App\Models\User;
use App\Support\Acl;
use Database\Seeders\RolesAndPermissionsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminAccessTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolesAndPermissionsSeeder::class);
    }

    private function userWithRole(string $role): User
    {
        return tap(User::factory()->create())->assignRole($role);
    }

    public function test_customer_cannot_access_admin_panel(): void
    {
        $this->actingAs($this->userWithRole(Acl::ROLE_CUSTOMER))
            ->get('/admin/dashboard')->assertForbidden();
    }

    public function test_shop_owner_cannot_manage_users(): void
    {
        $this->actingAs($this->userWithRole(Acl::ROLE_SHOP_OWNER))
            ->get('/admin/user')->assertForbidden();
    }

    public function test_admin_cannot_manage_roles_but_super_admin_can(): void
    {
        $this->actingAs($this->userWithRole(Acl::ROLE_ADMIN))->get('/admin/role')->assertForbidden();

        $super = $this->userWithRole(Acl::ROLE_SUPER_ADMIN);
        $this->assertTrue($super->can(Acl::MANAGE_ROLES));
        $this->assertTrue($super->canAccessAdmin());
    }
}
