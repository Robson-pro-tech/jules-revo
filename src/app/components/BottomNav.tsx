"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Send, CreditCard, PieChart, User } from "lucide-react";

export default function BottomNav() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home", icon: Home },
    { href: "/transfer", label: "Transfer", icon: Send },
    { href: "/cards", label: "Cards", icon: CreditCard },
    { href: "/analytics", label: "Analytics", icon: PieChart },
    { href: "/profile", label: "Profile", icon: User },
  ];

  return (
    <div className="absolute bottom-6 left-6 right-6 z-50">
      <nav className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl flex justify-between items-center px-4 py-3 shadow-lg shadow-black/20">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
             <Link
                key={link.href}
                href={link.href}
                className={`flex flex-col items-center gap-1 p-2 transition-all duration-300 relative ${
                  isActive ? "text-lime-400 -translate-y-1" : "text-slate-400 hover:text-slate-200"
                }`}
             >
                <Icon size={22} className="relative z-10" />
                {isActive && (
                   <span className="absolute -bottom-1 w-1 h-1 bg-lime-400 rounded-full" />
                )}
             </Link>
          );
        })}
      </nav>
    </div>
  );
}
