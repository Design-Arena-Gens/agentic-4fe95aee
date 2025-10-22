
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between">
        <Link href="/" className="text-white font-bold">
          ZipRecruiter Clone
        </Link>
        <div>
          <Link href="/login" className={`text-white mr-4 ${pathname === '/login' ? 'font-bold' : ''}`}>
            Login
          </Link>
          <Link href="/signup" className={`text-white ${pathname === '/signup' ? 'font-bold' : ''}`}>
            Signup
          </Link>
        </div>
      </div>
    </nav>
  );
}
