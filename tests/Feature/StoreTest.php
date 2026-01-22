<?php

use App\Enums\Role;
use App\Models\Store;
use App\Models\User;

test('class users can create store', function () {
    $user = User::factory()->class()->create();

    $response = $this->actingAs($user)->post(route('stores.store'), [
        'class_name' => 'XII RPL 1',
        'description' => 'Store description',
    ]);

    $response->assertRedirect(route('stores.index'));
    $this->assertDatabaseHas('stores', [
        'user_id' => $user->id,
        'class_name' => 'XII RPL 1',
    ]);
});

test('buyers cannot create store', function () {
    $user = User::factory()->buyer()->create();

    $response = $this->actingAs($user)->post(route('stores.store'), [
        'class_name' => 'XII RPL 1',
        'description' => 'Store description',
    ]);

    $response->assertForbidden();
});

test('class users can view their own stores', function () {
    $user = User::factory()->class()->create();
    $store = Store::factory()->create(['user_id' => $user->id]);

    $response = $this->actingAs($user)->get(route('stores.index'));

    $response->assertSuccessful();
    $response->assertInertia(fn ($page) => $page->component('Seller/Stores/Index'));
});

test('class users can update their own store', function () {
    $user = User::factory()->class()->create();
    $store = Store::factory()->create(['user_id' => $user->id]);

    $response = $this->actingAs($user)->put(route('stores.update', $store), [
        'class_name' => 'Updated Class Name',
        'description' => 'Updated description',
    ]);

    $response->assertRedirect(route('stores.index'));
    $this->assertDatabaseHas('stores', [
        'id' => $store->id,
        'class_name' => 'Updated Class Name',
    ]);
});

test('class users cannot update other users stores', function () {
    $user = User::factory()->class()->create();
    $otherUser = User::factory()->class()->create();
    $store = Store::factory()->create(['user_id' => $otherUser->id]);

    $response = $this->actingAs($user)->put(route('stores.update', $store), [
        'class_name' => 'Updated Class Name',
        'description' => 'Updated description',
    ]);

    $response->assertForbidden();
});
