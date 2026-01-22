<?php

namespace App\Services;

use App\Models\Order;
use App\Models\Store;
use Carbon\Carbon;
use Illuminate\Support\Collection;

class SalesReportService
{
    public function getDailyReport(?Carbon $date = null): Collection
    {
        $date = $date ?? Carbon::today();

        return Store::with(['orders' => function ($query) use ($date) {
            $query->whereDate('created_at', $date)
                ->where('status', 'completed');
        }])
            ->get()
            ->map(function ($store) use ($date) {
                $orders = $store->orders;
                $totalSales = $orders->sum('total_price');
                $orderCount = $orders->count();

                return [
                    'store_id' => $store->id,
                    'class_name' => $store->class_name,
                    'date' => $date->format('Y-m-d'),
                    'total_orders' => $orderCount,
                    'total_sales' => $totalSales,
                ];
            })
            ->filter(fn ($report) => $report['total_orders'] > 0);
    }

    public function getStoreDailyReport(Store $store, ?Carbon $date = null): array
    {
        $date = $date ?? Carbon::today();

        $orders = Order::where('store_id', $store->id)
            ->whereDate('created_at', $date)
            ->where('status', 'completed')
            ->get();

        return [
            'store_id' => $store->id,
            'class_name' => $store->class_name,
            'date' => $date->format('Y-m-d'),
            'total_orders' => $orders->count(),
            'total_sales' => $orders->sum('total_price'),
            'orders' => $orders,
        ];
    }
}
