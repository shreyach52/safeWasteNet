"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from './ui/button';
import { Leaf } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  
  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/list-waste', label: 'List Waste' },
    { href: '/scan', label: '📸 Scan' },
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/analytics', label: 'Analytics' },
    { href: '/immune', label: '🧬 Immune' },
    { href: '/leaderboard', label: '🏆 Leaderboard' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/5 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center px-4 justify-between">
        <Link href="/" className="flex items-center gap-2 text-white transition-transform hover:scale-105">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#e91e8c] to-[#3b82f6] flex items-center justify-center shadow-[0_0_12px_rgba(233,30,140,0.4)]">
            <Leaf className="h-4 w-4 text-white" />
          </div>
          <span className="font-sans font-bold text-xl tracking-tight text-white">WasteExchange</span>
        </Link>
        <div className="flex gap-6 items-center">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={cn(
                "text-sm font-medium transition-all duration-200 px-3 py-1.5 rounded-full font-sans",
                pathname === link.href 
                  ? "bg-white/15 text-white border border-white/20 shadow-sm" 
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
