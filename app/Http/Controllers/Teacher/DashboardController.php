<?php

namespace App\Http\Controllers\Teacher;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Store;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $stats = [
            'total_stores' => Store::count(),
            'total_orders' => Order::count(),
            'total_sales' => Order::where('status', 'completed')->sum('total_price'),
        ];

        $storeSales = Store::withCount([
            'orders as completed_orders_count' => function ($query) {
                $query->where('status', 'completed');
            },
            'orders as total_sales_sum' => function ($query) {
                $query->where('status', 'completed')->selectRaw('sum(total_price)');
            },
        ])
            ->get()
            ->map(function ($store) {
                return [
                    'id' => $store->id,
                    'class_name' => $store->class_name,
                    'completed_orders' => $store->completed_orders_count,
                    'total_sales' => $store->total_sales_sum ?? 0,
                ];
            })
            ->sortByDesc('total_sales')
            ->values();

        $recentOrders = Order::with(['store', 'user', 'orderItems.product'])
            ->latest()
            ->limit(20)
            ->get();

        return Inertia::render('Teacher/Dashboard', [
            'stats' => $stats,
            'storeSales' => $storeSales,
            'recentOrders' => $recentOrders,
        ]);
    }
}
