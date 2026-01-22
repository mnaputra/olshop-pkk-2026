import { Head, Link, router } from '@inertiajs/react';
import { ReactNode } from 'react';
import { route } from '@/lib/route';

interface AuthenticatedLayoutProps {
    children: ReactNode;
    title?: string;
    user?: {
        id: number;
        name: string;
        email: string;
        role: string;
    } | null;
}

export default function AuthenticatedLayout({ children, title, user }: AuthenticatedLayoutProps) {
    const handleLogout = () => {
        router.post(route('logout'));
    };

    const getNavigationItems = () => {
        if (!user) {
            return [];
        }

        const role = user.role;

        if (role === 'admin') {
            return [
                { name: 'Dashboard', href: route('admin.dashboard') },
                { name: 'Users', href: route('admin.users.index') },
                { name: 'Stores', href: route('admin.stores.index') },
            ];
        }

        if (role === 'teacher') {
            return [
                { name: 'Dashboard', href: route('teacher.dashboard') },
                { name: 'Sales', href: route('teacher.sales.index') },
                { name: 'Transactions', href: route('teacher.transactions.index') },
            ];
        }

        if (role === 'class') {
            return [
                { name: 'Dashboard', href: route('dashboard') },
                { name: 'Products', href: route('products.index') },
                { name: 'Orders', href: route('orders.index') },
                { name: 'Reports', href: route('seller.reports.index') },
            ];
        }

        if (role === 'buyer') {
            return [
                { name: 'Stores', href: route('buyer.stores.index') },
                { name: 'My Orders', href: route('orders.index') },
            ];
        }

        return [];
    };

    const navigationItems = getNavigationItems();

    return (
        <>
            <Head title={title} />
            <div className="min-h-screen bg-gray-100">
                <nav className="bg-white border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex">
                                <div className="flex-shrink-0 flex items-center">
                                    <Link href={route('dashboard')} className="text-xl font-bold text-indigo-600">
                                        SKANSAJI Market
                                    </Link>
                                </div>
                                <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                                    {navigationItems.map((item) => (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                                        >
                                            {item.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center">
                                {user && (
                                    <div className="flex items-center space-x-4">
                                        <span className="text-sm text-gray-700">{user.name}</span>
                                        <button
                                            onClick={handleLogout}
                                            className="text-sm text-gray-500 hover:text-gray-700"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </nav>

                <main className="py-6">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
                </main>
            </div>
        </>
    );
}
