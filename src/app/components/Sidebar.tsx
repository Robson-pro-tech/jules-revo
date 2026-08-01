"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Send, CreditCard } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Dashboard", icon: Home },
    { href: "/transfer", label: "Transfer", icon: Send },
    { href: "/cards", label: "Cards", icon: CreditCard },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-800 border-r border-slate-700 h-full p-4">
        <div className="flex items-center gap-2 mb-8 px-4">
          <div className="w-8 h-8 bg-lime-400 rounded-full flex items-center justify-center font-bold text-slate-900">
            KL
          </div>
          <span className="font-hanken font-bold text-xl tracking-tight text-white">Kinetic Ledger</span>
        </div>
        <nav className="flex-1 flex flex-col gap-2">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  isActive
                    ? "bg-slate-700 text-lime-400"
                    : "text-slate-400 hover:bg-slate-700 hover:text-white"
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-800 border-t border-slate-700 flex justify-around p-3 z-50">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-col items-center gap-1 p-2 ${
                isActive ? "text-lime-400" : "text-slate-400"
              }`}
            >
              <Icon size={24} />
              <span className="text-[10px] font-medium">{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
