"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ArrowDownLeft, MoreHorizontal } from "lucide-react";

export default function Dashboard() {
  const [activeCurrency] = useState("USD");

  const currencies = [
    { code: "USD", flag: "🇺🇸", balance: "12,450.00", account: "9876543210", routing: "021000021" },
    { code: "EUR", flag: "🇪🇺", balance: "4,230.50", iban: "DE89370400440532013000", bic: "MARKDEF1XXX" },
    { code: "GBP", flag: "🇬🇧", balance: "850.25", sortCode: "20-45-14", account: "12345678" },
  ];

  const activeWallet = currencies.find((c) => c.code === activeCurrency) || currencies[0];

  const quickContacts = [
    { name: "Emma", color: "bg-pink-500", img: "https://i.pravatar.cc/150?img=1" },
    { name: "David", color: "bg-blue-500", img: "https://i.pravatar.cc/150?img=11" },
    { name: "Sarah", color: "bg-purple-500", img: "https://i.pravatar.cc/150?img=5" },
    { name: "Mike", color: "bg-orange-500", img: "https://i.pravatar.cc/150?img=8" },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <header className="flex justify-between items-center mb-6 pt-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-lime-400 to-emerald-400 p-[2px]">
             <Image width={150} height={150} src="https://i.pravatar.cc/150?img=33" alt="Profile" className="w-full h-full rounded-full border-2 border-slate-900 object-cover" />
          </div>
          <div>
            <h1 className="text-xl font-hanken font-bold text-white leading-tight">Alex Rivera</h1>
            <p className="text-slate-400 text-xs">Pro Member</p>
          </div>
        </div>
        <button className="w-10 h-10 bg-white/5 backdrop-blur-md rounded-full border border-white/10 flex items-center justify-center text-slate-300">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
        </button>
      </header>

      {/* Featured Wallet Glass Card */}
      <div className="bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 mb-6 border border-white/10 relative overflow-hidden shadow-2xl">
        {/* Internal Glow */}
        <div className="absolute -top-24 -right-12 w-48 h-48 bg-lime-400/20 blur-[50px] rounded-full pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-12 w-48 h-48 bg-violet-500/20 blur-[50px] rounded-full pointer-events-none"></div>

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-2 bg-black/20 rounded-full px-3 py-1 border border-white/5">
              <span className="text-sm">{activeWallet.flag}</span>
              <span className="text-xs font-mono font-medium text-slate-300">{activeWallet.code}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>

          <div className="mb-6">
            <div className="text-4xl font-hanken font-bold text-white tracking-tight flex items-baseline gap-1">
               <span className="text-lime-400/80 text-2xl">
                 {activeWallet.code === "EUR" ? "€" : activeWallet.code === "GBP" ? "£" : "$"}
               </span>
               {activeWallet.balance}
            </div>
            <div className="text-xs text-emerald-400 flex items-center gap-1 mt-1">
               <ArrowUpRight size={12} /> +2.4% today
            </div>
          </div>

          <div className="flex gap-3">
             <button className="flex-1 bg-lime-400 text-slate-950 font-semibold py-3 rounded-full flex justify-center items-center gap-2 hover:bg-lime-300 transition-colors shadow-lg shadow-lime-400/20">
               <ArrowUpRight size={18} /> Send
             </button>
             <button className="flex-1 bg-white/10 backdrop-blur-md text-white font-semibold py-3 rounded-full border border-white/10 flex justify-center items-center gap-2 hover:bg-white/20 transition-colors">
               <ArrowDownLeft size={18} /> Add
             </button>
             <button className="w-12 h-[48px] bg-white/5 backdrop-blur-md text-white rounded-full border border-white/10 flex justify-center items-center hover:bg-white/10 transition-colors">
               <MoreHorizontal size={18} />
             </button>
          </div>
        </div>
      </div>

      {/* Upgraded Chart Visual Area */}
      <div className="mb-8 relative">
        <div className="flex justify-between items-center mb-4">
           <h2 className="text-sm font-semibold text-slate-200">Asset Velocity</h2>
           <div className="flex gap-2 text-xs font-medium bg-white/5 p-1 rounded-lg border border-white/5">
              <button className="px-2 py-1 rounded bg-white/10 text-white">1W</button>
              <button className="px-2 py-1 rounded text-slate-400">1M</button>
              <button className="px-2 py-1 rounded text-slate-400">YTD</button>
           </div>
        </div>
        <div className="h-32 w-full bg-slate-900/80 backdrop-blur-md rounded-3xl border border-white/5 relative overflow-hidden flex items-end">
           {/* Mock smooth multi-color area gradient chart */}
           <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full absolute inset-0">
              <defs>
                 <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d1ff26" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#d1ff26" stopOpacity="0.0" />
                 </linearGradient>
                 <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="50%" stopColor="#d1ff26" />
                    <stop offset="100%" stopColor="#10b981" />
                 </linearGradient>
              </defs>
              <path d="M0 100 L0 60 Q 25 30 50 50 T 100 20 L100 100 Z" fill="url(#chartGrad)" />
              <path d="M0 60 Q 25 30 50 50 T 100 20" fill="none" stroke="url(#lineGrad)" strokeWidth="3" strokeLinecap="round" />
           </svg>
           {/* Interactive indicator mock */}
           <div className="absolute left-[70%] top-[25%] -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_10px_rgba(209,255,38,1)] border-2 border-lime-400"></div>
           <div className="absolute left-[70%] top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
        </div>
      </div>

      {/* Quick Transfer Horizontal Avatar Bar */}
      <div>
        <div className="flex justify-between items-center mb-4">
           <h2 className="text-sm font-semibold text-slate-200">Quick Transfer</h2>
           <button className="text-xs text-lime-400 font-medium">See All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
           <button className="flex flex-col items-center gap-2 min-w-[64px]">
              <div className="w-14 h-14 rounded-full border border-dashed border-slate-600 flex items-center justify-center text-slate-400 hover:border-lime-400 hover:text-lime-400 transition-colors">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
              </div>
              <span className="text-xs text-slate-400 font-medium">New</span>
           </button>

           {quickContacts.map((contact, i) => (
             <button key={i} className="flex flex-col items-center gap-2 min-w-[64px] group">
                <div className="relative w-14 h-14">
                  <Image width={150} height={150} src={contact.img} alt={contact.name} className="w-full h-full rounded-full object-cover border-2 border-slate-900 group-hover:border-lime-400 transition-colors" />
                </div>
                <span className="text-xs text-slate-300 font-medium">{contact.name}</span>
             </button>
           ))}
        </div>
      </div>

    </div>
  );
}
