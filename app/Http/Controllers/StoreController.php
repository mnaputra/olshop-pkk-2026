<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreStoreRequest;
use App\Http\Requests\StoreUpdateRequest;
use App\Models\Store;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class StoreController extends Controller
{
    public function index(): Response
    {
        $stores = Store::with('user')
            ->when(Auth::user()->isClass(), function ($query) {
                return $query->where('user_id', Auth::id());
            })
            ->latest()
            ->get();

        return Inertia::render('Seller/Stores/Index', [
            'stores' => $stores,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Seller/Stores/Create');
    }

    public function store(StoreStoreRequest $request): RedirectResponse
    {
        $store = Store::create([
            'user_id' => Auth::id(),
            'class_name' => $request->class_name,
            'description' => $request->description,
        ]);

        return redirect()->route('stores.index')->with('success', 'Store created successfully.');
    }

    public function show(Store $store): Response
    {
        $this->authorize('view', $store);

        $store->load(['user', 'products', 'orders']);

        return Inertia::render('Seller/Stores/Show', [
            'store' => $store,
        ]);
    }

    public function edit(Store $store): Response
    {
        $this->authorize('update', $store);

        return Inertia::render('Seller/Stores/Edit', [
            'store' => $store,
        ]);
    }

    public function update(StoreUpdateRequest $request, Store $store): RedirectResponse
    {
        $store->update($request->validated());

        return redirect()->route('stores.index')->with('success', 'Store updated successfully.');
    }

    public function destroy(Store $store): RedirectResponse
    {
        $this->authorize('delete', $store);

        $store->delete();

        return redirect()->route('stores.index')->with('success', 'Store deleted successfully.');
    }
}
