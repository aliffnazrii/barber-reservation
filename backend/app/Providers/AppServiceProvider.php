<?php

namespace App\Providers;

use App\Support\Acl;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        // Super admins pass every permission check.
        Gate::before(fn ($user) => $user->hasRole(Acl::ROLE_SUPER_ADMIN) ? true : null);
    }
}
