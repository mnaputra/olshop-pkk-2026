import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout';
import { route } from '@/lib/route';

interface Order {
    id: number;
    buyer_name: string;
    total_price: string;
    status: string;
    payment_method: string;
    store?: {
        class_name: string;
    };
    user?: {
        name: string;
    };
}

interface Props {
    orders: Order[];
    auth?: {
        user?: {
            id: number;
            name: string;
            email: string;
            role: string;
        } | null;
    };
}

export default function Index({ orders, auth }: Props) {
    const handleStatusUpdate = (orderId: number, status: string) => {
        router.patch(route('orders.update', orderId), { status });
    };

    const isSeller = auth?.user?.role === 'class';

    return (
        <AuthenticatedLayout title="Orders" user={auth?.user}>
            <Head title="Orders" />
            <div className="py-6">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">Orders</h1>
                    <div className="bg-white shadow rounded-lg overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Order ID
                                    </th>
                                    {isSeller && (
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Buyer
                                        </th>
                                    )}
                                    {!isSeller && (
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Store
                                        </th>
                                    )}
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Total
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    {isSeller && (
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    )}
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        View
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {orders.length > 0 ? (
                                    orders.map((order) => (
                                        <tr key={order.id}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#{order.id}</td>
                                            {isSeller && (
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {order.buyer_name}
                                                </td>
                                            )}
                                            {!isSeller && (
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {order.store?.class_name}
                                                </td>
                                            )}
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
                                            {isSeller && (
                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                    {order.status === 'pending' && (
                                                        <button
                                                            onClick={() => handleStatusUpdate(order.id, 'processing')}
                                                            className="text-indigo-600 hover:text-indigo-900 mr-2"
                                                        >
                                                            Process
                                                        </button>
                                                    )}
                                                    {order.status === 'processing' && (
                                                        <button
                                                            onClick={() => handleStatusUpdate(order.id, 'completed')}
                                                            className="text-green-600 hover:text-green-900"
                                                        >
                                                            Complete
                                                        </button>
                                                    )}
                                                </td>
                                            )}
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <Link
                                                    href={route('orders.show', order.id)}
                                                    className="text-indigo-600 hover:text-indigo-900"
                                                >
                                                    View
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={isSeller ? 6 : 5}
                                            className="px-6 py-4 text-center text-sm text-gray-500"
                                        >
                                            No orders yet
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
