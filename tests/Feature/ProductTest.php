<?php

use App\Enums\Role;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;

test('class users can create products', function () {
    $user = User::factory()->class()->create();
    $store = Store::factory()->create(['user_id' => $user->id]);

    $response = $this->actingAs($user)->post(route('products.store'), [
        'store_id' => $store->id,
        'name' => 'Nasi Goreng',
        'price' => 15000,
        'stock' => 50,
        'description' => 'Delicious fried rice',
    ]);

    $response->assertRedirect(route('products.index'));
    $this->assertDatabaseHas('products', [
        'store_id' => $store->id,
        'name' => 'Nasi Goreng',
        'price' => 15000,
    ]);
});

test('buyers cannot create products', function () {
    $user = User::factory()->buyer()->create();
    $store = Store::factory()->create();

    $response = $this->actingAs($user)->post(route('products.store'), [
        'store_id' => $store->id,
        'name' => 'Nasi Goreng',
        'price' => 15000,
        'stock' => 50,
    ]);

    $response->assertForbidden();
});

test('class users can update their products', function () {
    $user = User::factory()->class()->create();
    $store = Store::factory()->create(['user_id' => $user->id]);
    $product = Product::factory()->create(['store_id' => $store->id]);

    $response = $this->actingAs($user)->put(route('products.update', $product), [
        'name' => 'Updated Product',
        'price' => 20000,
        'stock' => 100,
    ]);

    $response->assertRedirect(route('products.index'));
    $this->assertDatabaseHas('products', [
        'id' => $product->id,
        'name' => 'Updated Product',
        'price' => 20000,
    ]);
});

test('class users can delete their products', function () {
    $user = User::factory()->class()->create();
    $store = Store::factory()->create(['user_id' => $user->id]);
    $product = Product::factory()->create(['store_id' => $store->id]);

    $response = $this->actingAs($user)->delete(route('products.destroy', $product));

    $response->assertRedirect(route('products.index'));
    $this->assertDatabaseMissing('products', ['id' => $product->id]);
});
