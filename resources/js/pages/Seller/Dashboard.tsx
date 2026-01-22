import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout';
import { route } from '@/lib/route';

interface Store {
    id: number;
    class_name: string;
    description: string;
}

interface Order {
    id: number;
    buyer_name: string;
    total_price: string;
    status: string;
}

interface Props {
    hasStore: boolean;
    store?: Store;
    stats?: {
        total_orders: number;
        pending_orders: number;
        total_sales: number;
        total_products: number;
    };
    recentOrders?: Order[];
    auth?: {
        user?: {
            id: number;
            name: string;
            email: string;
            role: string;
        } | null;
    };
}

export default function Dashboard({ hasStore, store, stats, recentOrders, auth }: Props) {
    if (!hasStore) {
        return (
            <AuthenticatedLayout title="Dashboard" user={auth?.user}>
                <Head title="Dashboard" />
                <div className="py-6">
                    <div className="max-w-7xl mx-auto">
                        <div className="bg-white shadow rounded-lg p-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Welcome to SKANSAJI Market</h2>
                            <p className="text-gray-600 mb-4">
                                You need to create a store first before you can start selling products.
                            </p>
                            <Link
                                href={route('stores.create')}
                                className="inline-flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-indigo-700"
                            >
                                Create Store
                            </Link>
                        </div>
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    return (
        <AuthenticatedLayout title="Dashboard" user={auth?.user}>
            <Head title="Dashboard" />
            <div className="py-6">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="text-sm font-medium text-gray-500">Total Orders</div>
                                <div className="mt-1 text-2xl font-semibold text-gray-900">{stats?.total_orders || 0}</div>
                            </div>
                        </div>
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="text-sm font-medium text-gray-500">Pending Orders</div>
                                <div className="mt-1 text-2xl font-semibold text-yellow-600">{stats?.pending_orders || 0}</div>
                            </div>
                        </div>
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="text-sm font-medium text-gray-500">Total Sales</div>
                                <div className="mt-1 text-2xl font-semibold text-green-600">
                                    Rp {Number(stats?.total_sales || 0).toLocaleString('id-ID')}
                                </div>
                            </div>
                        </div>
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="text-sm font-medium text-gray-500">Total Products</div>
                                <div className="mt-1 text-2xl font-semibold text-gray-900">{stats?.total_products || 0}</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white shadow rounded-lg">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h2 className="text-lg font-medium text-gray-900">Recent Orders</h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Order ID
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Buyer
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Total
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Status
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {recentOrders && recentOrders.length > 0 ? (
                                        recentOrders.map((order) => (
                                            <tr key={order.id}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#{order.id}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {order.buyer_name}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                    Rp {Number(order.total_price).toLocaleString('id-ID')}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span
                                                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                            order.status === 'completed'
                                                                ? 'bg-green-100 text-green-800'
                                                                : order.status === 'processing'
                                                                ? 'bg-yellow-100 text-yellow-800'
                                                                : 'bg-gray-100 text-gray-800'
                                                        }`}
                                                    >
                                                        {order.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500">
                                                No orders yet
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
