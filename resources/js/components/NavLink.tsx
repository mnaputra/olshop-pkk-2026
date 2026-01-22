import { Link } from '@inertiajs/react';
import { ReactNode } from 'react';

interface NavLinkProps {
    href: string;
    active?: boolean;
    children: ReactNode;
}

export default function NavLink({ href, active, children }: NavLinkProps) {
    return (
        <Link
            href={href}
            className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                active
                    ? 'border-indigo-500 text-gray-900'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
            }`}
        >
            {children}
        </Link>
    );
}
