<?php

namespace Database\Seeders;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            UserSeeder::class,
        ]);

        // Create products for each store
        Store::each(function ($store) {
            Product::factory(5)->create([
                'store_id' => $store->id,
            ]);
        });

        // Create orders with order items
        Order::factory(20)->create()->each(function ($order) {
            $products = Product::where('store_id', $order->store_id)->inRandomOrder()->limit(rand(1, 3))->get();
            $totalPrice = 0;

            foreach ($products as $product) {
                $quantity = rand(1, 3);
                $price = $product->price;
                $totalPrice += $price * $quantity;

                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'quantity' => $quantity,
                    'price' => $price,
                ]);
            }

            $order->update(['total_price' => $totalPrice]);
        });
    }
}
