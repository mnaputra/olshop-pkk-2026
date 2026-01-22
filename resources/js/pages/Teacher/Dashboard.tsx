import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout';

interface StoreSale {
    id: number;
    class_name: string;
    completed_orders: number;
    total_sales: number;
}

interface Props {
    stats: {
        total_stores: number;
        total_orders: number;
        total_sales: number;
    };
    storeSales: StoreSale[];
    auth?: {
        user?: {
            id: number;
            name: string;
            email: string;
            role: string;
        } | null;
    };
}

export default function Dashboard({ stats, storeSales, auth }: Props) {
    return (
        <AuthenticatedLayout title="Teacher Dashboard" user={auth?.user}>
            <Head title="Teacher Dashboard" />
            <div className="py-6">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">Teacher Dashboard</h1>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 mb-6">
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="text-sm font-medium text-gray-500">Total Stores</div>
                                <div className="mt-1 text-2xl font-semibold text-gray-900">{stats.total_stores}</div>
                            </div>
                        </div>
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="text-sm font-medium text-gray-500">Total Orders</div>
                                <div className="mt-1 text-2xl font-semibold text-gray-900">{stats.total_orders}</div>
                            </div>
                        </div>
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="text-sm font-medium text-gray-500">Total Sales</div>
                                <div className="mt-1 text-2xl font-semibold text-green-600">
                                    Rp {Number(stats.total_sales).toLocaleString('id-ID')}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white shadow rounded-lg">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h2 className="text-lg font-medium text-gray-900">Sales by Class</h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Class
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Completed Orders
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Total Sales
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {storeSales.map((store) => (
                                        <tr key={store.id}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {store.class_name}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {store.completed_orders}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                Rp {Number(store.total_sales).toLocaleString('id-ID')}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
