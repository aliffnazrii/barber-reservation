<?php

namespace Database\Factories;

use App\Models\Shop;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Shop>
 */
class ShopFactory extends Factory
{
    public function definition(): array
    {
        $cities = [
            ['Kuala Lumpur', 'WP Kuala Lumpur'],
            ['Petaling Jaya', 'Selangor'],
            ['Shah Alam', 'Selangor'],
            ['Johor Bahru', 'Johor'],
            ['George Town', 'Penang'],
            ['Ipoh', 'Perak'],
        ];
        [$city, $state] = fake()->randomElement($cities);

        return [
            'name' => fake()->randomElement(['The', 'Classic', 'Urban', 'Gentlemen\'s', 'Old Town', 'Fade'])
                .' '.fake()->lastName().' '.fake()->randomElement(['Barbershop', 'Barber Co.', 'Grooming', 'Cuts']),
            'description' => fake()->paragraph(3),
            'address' => fake()->streetAddress(),
            'city' => $city,
            'state' => $state,
            'latitude' => fake()->latitude(1.3, 6.5),
            'longitude' => fake()->longitude(100.2, 104.2),
            'price_from' => fake()->randomElement([15, 20, 25, 30, 35, 45, 60]),
            'rating' => fake()->randomFloat(2, 3.8, 5),
            'reviews_count' => fake()->numberBetween(3, 600),
            'cover_image_url' => 'https://picsum.photos/seed/'.fake()->unique()->word().'/800/600',
            'is_active' => true,
        ];
    }
}
