<?php

namespace App\Support;

/**
 * Single source of truth for role & permission names.
 * Run `php artisan db:seed --class=RolesAndPermissionsSeeder` after editing.
 */
final class Acl
{
    // Roles
    public const ROLE_SUPER_ADMIN = 'super-admin';

    public const ROLE_ADMIN = 'admin';

    public const ROLE_SHOP_OWNER = 'shop-owner';

    public const ROLE_CUSTOMER = 'customer';

    // Permissions
    public const ACCESS_ADMIN = 'access admin panel';

    public const MANAGE_USERS = 'manage users';

    public const MANAGE_ROLES = 'manage roles';

    public const MANAGE_PERMISSIONS = 'manage permissions';

    public const MANAGE_SHOPS = 'manage shops';

    /** @return array<string, list<string>> role => permissions (super-admin bypasses via Gate::before) */
    public static function matrix(): array
    {
        return [
            self::ROLE_SUPER_ADMIN => self::permissions(),
            self::ROLE_ADMIN => [
                self::ACCESS_ADMIN,
                self::MANAGE_USERS,
                self::MANAGE_SHOPS,
            ],
            self::ROLE_SHOP_OWNER => [
                self::ACCESS_ADMIN,
                self::MANAGE_SHOPS,
            ],
            self::ROLE_CUSTOMER => [],
        ];
    }

    /** @return list<string> */
    public static function permissions(): array
    {
        return [
            self::ACCESS_ADMIN,
            self::MANAGE_USERS,
            self::MANAGE_ROLES,
            self::MANAGE_PERMISSIONS,
            self::MANAGE_SHOPS,
        ];
    }
}
