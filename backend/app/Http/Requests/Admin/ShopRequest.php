<?php

namespace App\Http\Requests\Admin;

use App\Support\Acl;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ShopRequest extends FormRequest
{
    public function authorize(): bool
    {
        return backpack_auth()->check() && backpack_user()->can(Acl::MANAGE_SHOPS);
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('shops', 'slug')->ignore($this->route('id'))],
            'description' => ['nullable', 'string'],
            'address' => ['nullable', 'string', 'max:255'],
            'city' => ['required', 'string', 'max:120'],
            'state' => ['nullable', 'string', 'max:120'],
            'latitude' => ['nullable', 'numeric', 'between:-90,90'],
            'longitude' => ['nullable', 'numeric', 'between:-180,180'],
            'price_from' => ['required', 'numeric', 'min:0'],
            'cover_image_url' => ['nullable', 'url'],
            'is_active' => ['boolean'],
            'owner' => ['nullable', 'exists:users,id'],
        ];
    }
}
