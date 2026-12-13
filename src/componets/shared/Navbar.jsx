import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import userAvatar from '@/assets/user.png';
import NavLink from './NavLink';

const Navbar = () => {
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
                <div className="grid h-12 w-12 place-items-center rounded-full bg-white ring-1 ring-slate-200 shadow-sm transition-shadow hover:shadow-md">
                    <Image
                        src={userAvatar}
                        alt="User avatar"
                        width={36}
                        height={36}
                        className="h-9 w-9 object-contain"
                    />
                </div>
                <Link
                    href="/login"
                    className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:translate-y-0"
                >
                    Login
                </Link>
            </div>
        </div>
    );
};

export default Navbar;