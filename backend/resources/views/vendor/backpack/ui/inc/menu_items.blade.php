{{-- This file is used for menu items by any Backpack v7 theme --}}
<li class="nav-item"><a class="nav-link" href="{{ backpack_url('dashboard') }}"><i class="la la-home nav-icon"></i> {{ trans('backpack::base.dashboard') }}</a></li>

@can(\App\Support\Acl::MANAGE_SHOPS)
    <x-backpack::menu-item title="Shops" icon="la la-store" :link="backpack_url('shop')" />
@endcan

@canany([\App\Support\Acl::MANAGE_USERS, \App\Support\Acl::MANAGE_ROLES, \App\Support\Acl::MANAGE_PERMISSIONS])
    <x-backpack::menu-dropdown title="Access control" icon="la la-user-shield">
        @can(\App\Support\Acl::MANAGE_USERS)
            <x-backpack::menu-dropdown-item title="Users" icon="la la-user" :link="backpack_url('user')" />
        @endcan
        @can(\App\Support\Acl::MANAGE_ROLES)
            <x-backpack::menu-dropdown-item title="Roles" icon="la la-id-badge" :link="backpack_url('role')" />
        @endcan
        @can(\App\Support\Acl::MANAGE_PERMISSIONS)
            <x-backpack::menu-dropdown-item title="Permissions" icon="la la-key" :link="backpack_url('permission')" />
        @endcan
    </x-backpack::menu-dropdown>
@endcanany
