import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout';
import { route } from '@/lib/route';

interface Store {
    id: number;
    class_name: string;
    description: string;
    products_count?: number;
}

interface Props {
    stores: Store[];
    auth?: {
        user?: {
            id: number;
            name: string;
            email: string;
            role: string;
        } | null;
    };
}

export default function Index({ stores, auth }: Props) {
    return (
        <AuthenticatedLayout title="Stores" user={auth?.user}>
            <Head title="Stores" />
            <div className="py-6">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">Available Stores</h1>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {stores.map((store) => (
                            <div
                                key={store.id}
                                className="bg-white overflow-hidden shadow rounded-lg hover:shadow-lg transition-shadow"
                            >
                                <div className="p-6">
                                    <h3 className="text-lg font-medium text-gray-900">{store.class_name}</h3>
                                    <p className="mt-2 text-sm text-gray-500">{store.description || 'No description'}</p>
                                    <div className="mt-4">
                                        <Link
                                            href={route('orders.create', { store_id: store.id })}
                                            className="text-indigo-600 hover:text-indigo-900 font-medium"
                                        >
                                            View Products →
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {stores.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-gray-500">No stores available at the moment.</p>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
