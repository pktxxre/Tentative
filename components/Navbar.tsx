'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5">
      <Link href="/" className="text-white text-xl font-semibold tracking-tight">
        Tentative
      </Link>
      <div className="flex items-center gap-8">
        <Link href="/browse" className="text-white font-medium hover:text-sage transition-colors">
          Browse
        </Link>
        <Link href="/review" className="text-white font-medium hover:text-sage transition-colors">
          Review
        </Link>
        <Link href="/profile" className="text-white font-medium hover:text-sage transition-colors">
          My Profile
        </Link>
      </div>
      <Link
        href="/profile"
        className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold"
        style={{ backgroundColor: '#355A32' }}
      >
        AJ
      </Link>
    </nav>
  );
}
