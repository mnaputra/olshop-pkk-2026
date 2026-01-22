<?php

namespace App\Console\Commands;

use App\Services\SalesReportService;
use Carbon\Carbon;
use Illuminate\Console\Command;

class GenerateDailySalesReport extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'sales:generate-daily-report {date?}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Generate daily sales report for all stores';

    /**
     * Execute the console command.
     */
    public function handle(SalesReportService $service): int
    {
        $dateInput = $this->argument('date');
        $date = $dateInput ? Carbon::parse($dateInput) : Carbon::yesterday();

        $this->info("Generating daily sales report for {$date->format('Y-m-d')}...");

        $reports = $service->getDailyReport($date);

        if ($reports->isEmpty()) {
            $this->warn('No sales data found for the specified date.');
            return Command::SUCCESS;
        }

        $this->table(
            ['Class', 'Orders', 'Total Sales'],
            $reports->map(fn ($report) => [
                $report['class_name'],
                $report['total_orders'],
                'Rp '.number_format($report['total_sales'], 0, ',', '.'),
            ])
        );

        $totalSales = $reports->sum('total_sales');
        $totalOrders = $reports->sum('total_orders');

        $this->info("\nTotal Orders: {$totalOrders}");
        $this->info('Total Sales: Rp '.number_format($totalSales, 0, ',', '.'));

        return Command::SUCCESS;
    }
}
