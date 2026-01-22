<?php

namespace Database\Factories;

use App\Models\Store;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $foodItems = [
            'Nasi Goreng', 'Mie Ayam', 'Bakso', 'Sate', 'Gado-gado',
            'Pempek', 'Rendang', 'Soto', 'Rawon', 'Gudeg',
            'Es Jeruk', 'Es Teh', 'Jus Alpukat', 'Kopi', 'Susu',
            'Kerupuk', 'Keripik', 'Kue', 'Pudding', 'Es Krim',
        ];

        return [
            'store_id' => Store::factory(),
            'name' => fake()->randomElement($foodItems),
            'description' => fake()->sentence(),
            'price' => fake()->numberBetween(5000, 50000),
            'stock' => fake()->numberBetween(0, 100),
            'is_available' => true,
        ];
    }
}
