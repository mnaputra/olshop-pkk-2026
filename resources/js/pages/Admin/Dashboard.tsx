import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout';

interface Props {
    stats: {
        total_users: number;
        total_stores: number;
        total_products: number;
        total_orders: number;
        total_sales: number;
    };
    auth?: {
        user?: {
            id: number;
            name: string;
            email: string;
            role: string;
        } | null;
    };
}

export default function Dashboard({ stats, auth }: Props) {
    return (
        <AuthenticatedLayout title="Admin Dashboard" user={auth?.user}>
            <Head title="Admin Dashboard" />
            <div className="py-6">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 mb-6">
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="text-sm font-medium text-gray-500">Total Users</div>
                                <div className="mt-1 text-2xl font-semibold text-gray-900">{stats.total_users}</div>
                            </div>
                        </div>
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="text-sm font-medium text-gray-500">Total Stores</div>
                                <div className="mt-1 text-2xl font-semibold text-gray-900">{stats.total_stores}</div>
                            </div>
                        </div>
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                            <div className="p-5">
                                <div className="text-sm font-medium text-gray-500">Total Products</div>
                                <div className="mt-1 text-2xl font-semibold text-gray-900">{stats.total_products}</div>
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
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
