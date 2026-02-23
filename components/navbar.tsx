'use client';
import Link from 'next/link';
import DarkModeToggle from './darkmode_toggle';
import About from '@/app/about/page';

export default function Navbar() {
    return (
        <header className="bg-black text-white px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold">🎬 TJ Movies</h1>

            <nav className="flex gap-6 ">
                <button className="hover:text-red-600 hover:underline cursor-pointer "
                >
                    <Link href="/about">About</Link>
                </button>
                <button className="hover:text-red-600 hover:underline cursor-pointer">
                    <Link href="/" className="hover:text-red-500 gap-6 ">Home</Link>
                </button>
                <button className="hover:text-red-600 hover:underline cursor-pointer">
                    <Link href="/" className="hover:text-red-500">Movies</Link>
                </button>
                <button className="hover:text-red-600 hover:underline cursor-pointer">
                    <Link href="/" className="hover:text-red-500">Popular</Link>
                </button>



                <DarkModeToggle />
            </nav>
        </header>
    );
}
