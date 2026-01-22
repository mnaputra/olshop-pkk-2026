<?php

namespace App\Http\Controllers;

use App\Enums\Role;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response|RedirectResponse
    {
        $user = Auth::user();

        return match ($user->role) {
            Role::Admin => redirect()->route('admin.dashboard'),
            Role::Teacher => redirect()->route('teacher.dashboard'),
            Role::Seller => $this->sellerDashboard(),
            Role::Buyer => redirect()->route('buyer.stores.index'),
            default => redirect()->route('login'),
        };
    }

    private function sellerDashboard(): Response
    {
        $store = Auth::user()->store;

        if (! $store) {
            return Inertia::render('Seller/Dashboard', [
                'hasStore' => false,
            ]);
        }

        $stats = [
            'total_orders' => Order::where('store_id', $store->id)->count(),
            'pending_orders' => Order::where('store_id', $store->id)
                ->where('status', 'pending')
                ->count(),
            'total_sales' => Order::where('store_id', $store->id)
                ->where('status', 'completed')
                ->sum('total_price'),
            'total_products' => Product::where('store_id', $store->id)->count(),
        ];

        $recentOrders = Order::where('store_id', $store->id)
            ->with(['user', 'orderItems.product'])
            ->latest()
            ->limit(5)
            ->get();

        return Inertia::render('Seller/Dashboard', [
            'hasStore' => true,
            'store' => $store,
            'stats' => $stats,
            'recentOrders' => $recentOrders,
        ]);
    }
}
