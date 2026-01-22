// Simple route helper for frontend
// This will be replaced by Wayfinder generated routes after running: php artisan wayfinder:generate

declare global {
    interface Window {
        route?: (name: string, params?: any) => string;
    }
}

export function route(name: string, params?: any): string {
    if (typeof window !== 'undefined' && (window as any).route) {
        return (window as any).route(name, params);
    }

    // Fallback: construct URL manually (for development)
    const routes: Record<string, string> = {
        'home': '/',
        'login': '/login',
        'register': '/register',
        'logout': '/logout',
        'dashboard': '/dashboard',
        'admin.dashboard': '/admin/dashboard',
        'teacher.dashboard': '/teacher/dashboard',
        'teacher.sales.index': '/teacher/sales',
        'teacher.transactions.index': '/teacher/transactions',
        'stores.index': '/stores',
        'stores.create': '/stores/create',
        'stores.store': '/stores',
        'stores.update': (id: number) => `/stores/${id}`,
        'stores.destroy': (id: number) => `/stores/${id}`,
        'products.index': '/products',
        'products.create': '/products/create',
        'products.store': '/products',
        'products.edit': (id: number) => `/products/${id}/edit`,
        'products.update': (id: number) => `/products/${id}`,
        'products.destroy': (id: number) => `/products/${id}`,
        'orders.index': '/orders',
        'orders.create': '/orders/create',
        'orders.store': '/orders',
        'orders.show': (id: number) => `/orders/${id}`,
        'orders.update': (id: number) => `/orders/${id}`,
        'buyer.stores.index': '/buyer/stores',
        'seller.reports.index': '/reports',
    };

    const routeDef = routes[name];
    
    if (typeof routeDef === 'function') {
        return routeDef(params);
    }
    
    if (typeof routeDef === 'string') {
        if (params && typeof params === 'object') {
            let url = routeDef;
            Object.keys(params).forEach(key => {
                url = url.replace(`{${key}}`, params[key]);
            });
            return url;
        }
        if (params !== undefined) {
            return routeDef.replace('{id}', params.toString());
        }
        return routeDef;
    }

    // Default fallback
    return `/${name.replace('.', '/')}`;
}
