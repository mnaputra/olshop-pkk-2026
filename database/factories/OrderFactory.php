<?php

namespace Database\Factories;

use App\Enums\OrderStatus;
use App\Models\Store;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Order>
 */
class OrderFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'store_id' => Store::factory(),
            'user_id' => User::factory()->buyer(),
            'buyer_name' => fake()->name(),
            'buyer_email' => fake()->safeEmail(),
            'total_price' => fake()->numberBetween(10000, 100000),
            'status' => fake()->randomElement([OrderStatus::Pending, OrderStatus::Processing, OrderStatus::Completed]),
            'payment_method' => fake()->randomElement(['pay_on_pickup', 'manual_transfer']),
            'notes' => fake()->optional()->sentence(),
        ];
    }
}
