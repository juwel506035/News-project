'use client';
import { Suspense } from 'react';
import { useState } from 'react';
import Link from 'next/link';
import userAvatar from '@/assets/user.png';
import NavLink from './NavLink';
import { authClient } from '@/lib/auth-client';

const Navbar = () => {
    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;
    const [isSigningOut, setIsSigningOut] = useState(false);

    const handleLogout = async () => {
        setIsSigningOut(true);
        try {
            const { error } = await authClient.signOut();

            if (error) {
                setIsSigningOut(false);
                return;
            }

            window.location.assign('/login');
        } catch {
            setIsSigningOut(false);
        }
    };

    return (
        <div className='flex justify-between items-center p-4 container mx-auto'>
            <div></div>
            <ul className='flex gap-4'>
                <li>
                    <Suspense fallback={<Link href="/" className="text-blue-500 hover:text-blue-700">Home</Link>}>
                        <NavLink href="/">Home</NavLink>
                    </Suspense>
                </li>
                <li>
                    <Suspense fallback={<Link href="/about" className="text-blue-500 hover:text-blue-700">About</Link>}>
                        <NavLink href="/about">About</NavLink>
                    </Suspense>
                </li>
                <li>
                    <Suspense fallback={<Link href="/contact" className="text-blue-500 hover:text-blue-700">Contact</Link>}>
                        <NavLink href="/contact">Contact</NavLink>
                    </Suspense>
                </li>
            </ul>

            <div className="flex items-center gap-3">
                {user && <h2>Hello, {user.name}</h2>}
                <div className="h-12 w-12 overflow-hidden rounded-full bg-white ring-1 ring-slate-200 shadow-sm transition-shadow hover:shadow-md">
                    <img
                        src={user?.image || userAvatar.src}
                        alt="User avatar"
                        width={48}
                        height={48}
                        className="h-full w-full rounded-full object-cover"
                        onError={(event) => {
                            if (event.currentTarget.src !== userAvatar.src) {
                                event.currentTarget.src = userAvatar.src;
                            }
                        }}
                    />
                </div>
                {user ? (
                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={isSigningOut}
                        className="rounded-full bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-wait disabled:opacity-60"
                    >
                        {isSigningOut ? 'Logging out…' : 'Logout'}
                    </button>
                ) : !isPending ? (
                    <Link
                        href="/login"
                        className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:translate-y-0"
                    >
                        Login
                    </Link>
                ) : null}
            </div>
        </div>
    );
};

export default Navbar;
