<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ShopResource;
use App\Models\Shop;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class ShopController extends Controller
{
    /** GET /api/shops?q=&city=&sort=rating|price&per_page= */
    public function index(Request $request): AnonymousResourceCollection
    {
        $validated = $request->validate([
            'q' => ['nullable', 'string', 'max:100'],
            'city' => ['nullable', 'string', 'max:120'],
            'sort' => ['nullable', 'in:rating,price,newest'],
            'per_page' => ['nullable', 'integer', 'min:1', 'max:50'],
        ]);

        $query = Shop::query()
            ->active()
            ->search($validated['q'] ?? null)
            ->when($validated['city'] ?? null, fn ($q, $city) => $q->where('city', $city));

        match ($validated['sort'] ?? 'rating') {
            'price' => $query->orderBy('price_from'),
            'newest' => $query->latest(),
            default => $query->orderByDesc('rating'),
        };

        return ShopResource::collection($query->paginate($validated['per_page'] ?? 20));
    }

    /** GET /api/shops/{slug} */
    public function show(Shop $shop): ShopResource
    {
        abort_unless($shop->is_active, 404);

        return new ShopResource($shop);
    }

    /** GET /api/cities — distinct cities for the search filter */
    public function cities()
    {
        return response()->json([
            'data' => Shop::active()->distinct()->orderBy('city')->pluck('city'),
        ]);
    }
}
