'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Home', icon: '🏠' },
    { href: '/progress', label: 'Progress', icon: '📊' },
    { href: '/profile', label: 'Profile', icon: '👤' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-zinc-900/95 backdrop-blur-lg border-t border-zinc-800 shadow-2xl">
      <div className="max-w-md mx-auto flex justify-around">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`flex-1 flex flex-col items-center py-4 transition-all duration-200 ${
              pathname === link.href
                ? 'text-blue-500 scale-105'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <span className="text-2xl mb-1">{link.icon}</span>
            <span className="text-xs font-medium">{link.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
