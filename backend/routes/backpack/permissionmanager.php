<?php

use App\Support\Acl;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Backpack\PermissionManager Routes (overridden)
|--------------------------------------------------------------------------
| Same as the package's routes, but each CRUD is guarded by a permission.
*/

Route::group([
    'namespace' => 'Backpack\PermissionManager\app\Http\Controllers',
    'prefix' => config('backpack.base.route_prefix', 'admin'),
    'middleware' => ['web', backpack_middleware()],
], function () {
    Route::middleware('can:'.Acl::MANAGE_PERMISSIONS)->group(function () {
        Route::crud('permission', 'PermissionCrudController');
    });
    Route::middleware('can:'.Acl::MANAGE_ROLES)->group(function () {
        Route::crud('role', 'RoleCrudController');
    });
    Route::middleware('can:'.Acl::MANAGE_USERS)->group(function () {
        Route::crud('user', 'UserCrudController');
    });
});
