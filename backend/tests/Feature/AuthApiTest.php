<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\RolesAndPermissionsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolesAndPermissionsSeeder::class);
    }

    public function test_register_creates_customer_and_returns_token(): void
    {
        $res = $this->postJson('/api/v1/auth/register', [
            'name' => 'Ali',
            'email' => 'ali@example.com',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
        ]);

        $res->assertCreated()->assertJsonPath('user.roles.0', 'customer')->assertJsonStructure(['token']);
    }

    public function test_login_me_logout(): void
    {
        User::factory()->create(['email' => 'a@example.com', 'password' => 'password']);

        $token = $this->postJson('/api/v1/auth/login', ['email' => 'a@example.com', 'password' => 'password'])
            ->assertOk()->json('token');

        $this->withToken($token)->getJson('/api/v1/auth/me')->assertOk()->assertJsonPath('data.email', 'a@example.com');
        $this->withToken($token)->postJson('/api/v1/auth/logout')->assertOk();
    }

    public function test_login_rejects_bad_password(): void
    {
        User::factory()->create(['email' => 'a@example.com', 'password' => 'password']);

        $this->postJson('/api/v1/auth/login', ['email' => 'a@example.com', 'password' => 'nope'])
            ->assertUnprocessable();
    }
}
