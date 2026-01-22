<?php

namespace App\Http\Controllers;

use App\Enums\OrderStatus;
use App\Http\Requests\OrderStoreRequest;
use App\Http\Requests\OrderUpdateRequest;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index(): Response
    {
        $orders = Order::with(['store', 'user', 'orderItems.product'])
            ->when(Auth::user()->isBuyer(), function ($query) {
                return $query->where('user_id', Auth::id());
            })
            ->when(Auth::user()->isClass(), function ($query) {
                return $query->whereHas('store', function ($q) {
                    $q->where('user_id', Auth::id());
                });
            })
            ->latest()
            ->get();

        return Inertia::render('Orders/Index', [
            'orders' => $orders,
        ]);
    }

    public function create(): Response
    {
        $stores = \App\Models\Store::with('products')->where('is_active', true)->get();

        return Inertia::render('Buyer/Orders/Create', [
            'stores' => $stores,
        ]);
    }

    public function store(OrderStoreRequest $request): RedirectResponse
    {
        DB::transaction(function () use ($request) {
            $totalPrice = 0;
            $items = [];

            foreach ($request->items as $item) {
                $product = Product::findOrFail($item['product_id']);

                if ($product->stock < $item['quantity']) {
                    throw new \Exception("Insufficient stock for product: {$product->name}");
                }

                $itemPrice = $product->price * $item['quantity'];
                $totalPrice += $itemPrice;

                $items[] = [
                    'product_id' => $product->id,
                    'quantity' => $item['quantity'],
                    'price' => $product->price,
                ];

                $product->decrement('stock', $item['quantity']);
            }

            $order = Order::create([
                'store_id' => $request->store_id,
                'user_id' => Auth::id(),
                'buyer_name' => $request->buyer_name,
                'buyer_email' => $request->buyer_email,
                'total_price' => $totalPrice,
                'status' => OrderStatus::Pending,
                'payment_method' => $request->payment_method,
                'notes' => $request->notes,
            ]);

            foreach ($items as $item) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item['product_id'],
                    'quantity' => $item['quantity'],
                    'price' => $item['price'],
                ]);
            }
        });

        return redirect()->route('orders.index')->with('success', 'Order created successfully.');
    }

    public function show(Order $order): Response
    {
        $this->authorize('view', $order);

        $order->load(['store', 'user', 'orderItems.product']);

        return Inertia::render('Orders/Show', [
            'order' => $order,
        ]);
    }

    public function update(OrderUpdateRequest $request, Order $order): RedirectResponse
    {
        $order->update([
            'status' => OrderStatus::from($request->status),
        ]);

        return redirect()->route('orders.index')->with('success', 'Order updated successfully.');
    }
}
