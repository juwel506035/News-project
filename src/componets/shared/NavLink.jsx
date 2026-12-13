'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NavLink = ({ href, children }) => {
    const pathname = usePathname();
    const isActive = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

    return (
        <Link
            href={href}
            aria-current={isActive ? 'page' : undefined}
            className={`text-blue-500 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                isActive ? 'font-semibold underline decoration-2 underline-offset-4' : ''
            }`}
        >
            {children}
        </Link>
    );
};

export default NavLink;