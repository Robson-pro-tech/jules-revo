"use client";

import { useState } from "react";
import { ArrowUpRight, ArrowDownLeft, RefreshCcw, CreditCard, Lock } from "lucide-react";

export default function Dashboard() {
  const [activeCurrency, setActiveCurrency] = useState("USD");

  const currencies = [
    { code: "USD", flag: "🇺🇸", balance: "12,450.00", account: "9876543210", routing: "021000021" },
    { code: "EUR", flag: "🇪🇺", balance: "4,230.50", iban: "DE89370400440532013000", bic: "MARKDEF1XXX" },
    { code: "GBP", flag: "🇬🇧", balance: "850.25", sortCode: "20-45-14", account: "12345678" },
    { code: "JPY", flag: "🇯🇵", balance: "250,000", account: "1234567" },
  ];

  const activeWallet = currencies.find((c) => c.code === activeCurrency) || currencies[0];

  const actions = [
    { label: "Send", icon: ArrowUpRight },
    { label: "Receive", icon: ArrowDownLeft },
    { label: "Exchange", icon: RefreshCcw },
    { label: "Cards", icon: CreditCard },
    { label: "Vaults", icon: Lock },
  ];

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-hanken font-bold text-white">Good morning, Alex</h1>
          <p className="text-slate-400 text-sm">Here is your portfolio summary</p>
        </div>
        <div className="w-10 h-10 bg-slate-700 rounded-full border border-slate-600"></div>
      </header>

      {/* Currency Selector Carousel */}
      <div className="flex gap-4 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        {currencies.map((currency) => (
          <button
            key={currency.code}
            onClick={() => setActiveCurrency(currency.code)}
            className={`flex items-center gap-3 px-5 py-3 rounded-2xl min-w-[140px] transition-all border ${
              activeCurrency === currency.code
                ? "bg-slate-700 border-lime-400/50 shadow-[0_0_15px_rgba(209,255,38,0.1)]"
                : "bg-slate-800 border-slate-700 hover:border-slate-500"
            }`}
          >
            <span className="text-2xl">{currency.flag}</span>
            <div className="text-left">
              <div className="font-mono text-sm font-medium text-slate-300">{currency.code}</div>
              <div className="font-hanken font-bold text-white">
                {currency.code === "JPY" ? "¥" : currency.code === "EUR" ? "€" : currency.code === "GBP" ? "£" : "$"}{currency.balance}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Featured Wallet Details */}
      <div className="bg-slate-800 rounded-3xl p-6 md:p-8 mb-8 border border-slate-700 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-lime-400/10 blur-3xl rounded-full pointer-events-none"></div>

        <div className="flex justify-between items-start mb-8">
          <div>
            <div className="text-slate-400 mb-1 text-sm">Total {activeWallet.code} Balance</div>
            <div className="text-4xl md:text-5xl font-hanken font-bold text-white flex items-baseline gap-2">
               {activeWallet.code === "JPY" ? "¥" : activeWallet.code === "EUR" ? "€" : activeWallet.code === "GBP" ? "£" : "$"}
               {activeWallet.balance}
            </div>
          </div>
          <span className="text-4xl">{activeWallet.flag}</span>
        </div>

        <div className="bg-slate-900/50 rounded-2xl p-4 border border-slate-700/50">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm text-slate-400 font-medium uppercase tracking-wider">Local Account Details</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {activeWallet.account && (
              <div>
                <div className="text-xs text-slate-500 mb-1">Account Number</div>
                <div className="font-mono text-sm text-slate-200">{activeWallet.account}</div>
              </div>
            )}
            {activeWallet.routing && (
              <div>
                <div className="text-xs text-slate-500 mb-1">Routing Number (ACH/Wire)</div>
                <div className="font-mono text-sm text-slate-200">{activeWallet.routing}</div>
              </div>
            )}
            {activeWallet.iban && (
              <div>
                <div className="text-xs text-slate-500 mb-1">IBAN (SEPA)</div>
                <div className="font-mono text-sm text-slate-200">{activeWallet.iban}</div>
              </div>
            )}
            {activeWallet.bic && (
              <div>
                <div className="text-xs text-slate-500 mb-1">BIC/SWIFT</div>
                <div className="font-mono text-sm text-slate-200">{activeWallet.bic}</div>
              </div>
            )}
            {activeWallet.sortCode && (
              <div>
                <div className="text-xs text-slate-500 mb-1">Sort Code (FPS)</div>
                <div className="font-mono text-sm text-slate-200">{activeWallet.sortCode}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-5 gap-2 md:gap-4 mb-8">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button key={action.label} className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-slate-800 rounded-full flex items-center justify-center text-lime-400 border border-slate-700 group-hover:bg-lime-400 group-hover:text-slate-900 transition-colors">
                <Icon size={24} />
              </div>
              <span className="text-xs text-slate-400 font-medium group-hover:text-slate-200">{action.label}</span>
            </button>
          );
        })}
      </div>

      {/* Recent Activity Mock */}
      <div>
        <h2 className="text-lg font-hanken font-bold text-white mb-4">Recent Transactions</h2>
        <div className="space-y-3">
          {[
            { name: "Apple Store", date: "Today, 14:20", amount: "-$120.00", icon: "🍎" },
            { name: "Salary Deposit", date: "Yesterday, 09:00", amount: "+$4,500.00", icon: "🏢", positive: true },
            { name: "Uber", date: "Aug 15, 20:45", amount: "-$15.50", icon: "🚗" },
          ].map((tx, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-2xl border border-slate-700/30">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center text-xl">
                  {tx.icon}
                </div>
                <div>
                  <div className="font-medium text-slate-200">{tx.name}</div>
                  <div className="text-xs text-slate-500">{tx.date}</div>
                </div>
              </div>
              <div className={`font-mono font-medium ${tx.positive ? "text-emerald-500" : "text-white"}`}>
                {tx.amount}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
