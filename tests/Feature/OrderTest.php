<?php

use App\Enums\OrderStatus;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;

test('buyers can create orders', function () {
    $buyer = User::factory()->buyer()->create();
    $store = Store::factory()->create();
    $product = Product::factory()->create([
        'store_id' => $store->id,
        'stock' => 10,
    ]);

    $response = $this->actingAs($buyer)->post(route('orders.store'), [
        'store_id' => $store->id,
        'buyer_name' => $buyer->name,
        'buyer_email' => $buyer->email,
        'payment_method' => 'pay_on_pickup',
        'items' => [
            [
                'product_id' => $product->id,
                'quantity' => 2,
            ],
        ],
    ]);

    $response->assertRedirect(route('orders.index'));
    $this->assertDatabaseHas('orders', [
        'store_id' => $store->id,
        'user_id' => $buyer->id,
        'status' => OrderStatus::Pending->value,
    ]);

    $order = Order::where('store_id', $store->id)->first();
    $this->assertDatabaseHas('order_items', [
        'order_id' => $order->id,
        'product_id' => $product->id,
        'quantity' => 2,
    ]);

    // Check stock is decremented
    $product->refresh();
    expect($product->stock)->toBe(8);
});

test('class users can update order status', function () {
    $seller = User::factory()->class()->create();
    $store = Store::factory()->create(['user_id' => $seller->id]);
    $buyer = User::factory()->buyer()->create();
    $order = Order::factory()->create([
        'store_id' => $store->id,
        'user_id' => $buyer->id,
        'status' => OrderStatus::Pending,
    ]);

    $response = $this->actingAs($seller)->patch(route('orders.update', $order), [
        'status' => 'processing',
    ]);

    $response->assertRedirect(route('orders.index'));
    $this->assertDatabaseHas('orders', [
        'id' => $order->id,
        'status' => OrderStatus::Processing->value,
    ]);
});

test('buyers can view their own orders', function () {
    $buyer = User::factory()->buyer()->create();
    $order = Order::factory()->create(['user_id' => $buyer->id]);

    $response = $this->actingAs($buyer)->get(route('orders.index'));

    $response->assertSuccessful();
    $response->assertInertia(fn ($page) => $page->component('Orders/Index'));
});

test('buyers cannot view other users orders', function () {
    $buyer = User::factory()->buyer()->create();
    $otherBuyer = User::factory()->buyer()->create();
    $order = Order::factory()->create(['user_id' => $otherBuyer->id]);

    $response = $this->actingAs($buyer)->get(route('orders.show', $order));

    $response->assertForbidden();
});
