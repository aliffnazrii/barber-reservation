<?php

namespace App\Http\Controllers\Admin;

use App\Http\Requests\Admin\ShopRequest;
use App\Models\Shop;
use App\Support\Acl;
use Backpack\CRUD\app\Http\Controllers\CrudController;
use Backpack\CRUD\app\Http\Controllers\Operations\CreateOperation;
use Backpack\CRUD\app\Http\Controllers\Operations\DeleteOperation;
use Backpack\CRUD\app\Http\Controllers\Operations\ListOperation;
use Backpack\CRUD\app\Http\Controllers\Operations\ShowOperation;
use Backpack\CRUD\app\Http\Controllers\Operations\UpdateOperation;
use Backpack\CRUD\app\Library\CrudPanel\CrudPanelFacade as CRUD;

class ShopCrudController extends CrudController
{
    use CreateOperation;
    use DeleteOperation;
    use ListOperation;
    use ShowOperation;
    use UpdateOperation;

    public function setup(): void
    {
        CRUD::setModel(Shop::class);
        CRUD::setRoute(config('backpack.base.route_prefix').'/shop');
        CRUD::setEntityNameStrings('shop', 'shops');

        // Shop owners only see / edit their own shops; admins see everything.
        $user = backpack_user();
        if (! $user->hasAnyRole([Acl::ROLE_SUPER_ADMIN, Acl::ROLE_ADMIN])) {
            CRUD::addClause('where', 'owner_id', $user->id);
        }
    }

    protected function setupListOperation(): void
    {
        CRUD::column('name');
        CRUD::column('city');
        CRUD::column('price_from')->type('number')->prefix('RM ')->decimals(2);
        CRUD::column('rating')->type('number')->decimals(2);
        CRUD::column('owner')->type('relationship')->attribute('name');
        CRUD::column('is_active')->type('boolean')->label('Active');
    }

    protected function setupCreateOperation(): void
    {
        CRUD::setValidation(ShopRequest::class);

        CRUD::field('name')->wrapper(['class' => 'form-group col-md-8']);
        CRUD::field('slug')->hint('Leave empty to auto-generate.')->wrapper(['class' => 'form-group col-md-4']);
        CRUD::field('description')->type('textarea');
        CRUD::field('address');
        CRUD::field('city')->wrapper(['class' => 'form-group col-md-6']);
        CRUD::field('state')->wrapper(['class' => 'form-group col-md-6']);
        CRUD::field('latitude')->type('number')->attributes(['step' => 'any'])->wrapper(['class' => 'form-group col-md-6']);
        CRUD::field('longitude')->type('number')->attributes(['step' => 'any'])->wrapper(['class' => 'form-group col-md-6']);
        CRUD::field('price_from')->type('number')->prefix('RM')->attributes(['step' => '0.01']);
        CRUD::field('cover_image_url')->type('url')->label('Cover image URL');
        CRUD::field('is_active')->type('switch')->label('Active')->default(true);

        if (backpack_user()->hasAnyRole([Acl::ROLE_SUPER_ADMIN, Acl::ROLE_ADMIN])) {
            CRUD::field('owner')->type('select')->entity('owner')->attribute('name');
        } else {
            CRUD::field('owner_id')->type('hidden')->value(backpack_user()->id);
        }
    }

    protected function setupUpdateOperation(): void
    {
        $this->setupCreateOperation();
    }
}
