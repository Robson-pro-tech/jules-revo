"use client";

import { Lock, TrendingUp } from "lucide-react";

export default function Analytics() {
  const categories = [
    { name: "Travel", amount: "4,250", color: "bg-blue-500", percent: 45 },
    { name: "Shopping", amount: "2,100", color: "bg-purple-500", percent: 22 },
    { name: "Food", amount: "1,850", color: "bg-orange-500", percent: 18 },
    { name: "Transfers", amount: "1,200", color: "bg-lime-400", percent: 15 },
  ];

  const vaults = [
    { name: "Tokyo Trip", target: "5,000", current: "3,250", currency: "USD", progress: 65, color: "from-blue-500 to-indigo-500" },
    { name: "Emergency", target: "10,000", current: "8,500", currency: "EUR", progress: 85, color: "from-emerald-500 to-teal-500" },
  ];

  return (
    <div className="p-6">
      <header className="flex justify-between items-center mb-8 pt-4">
         <h1 className="text-xl font-hanken font-bold text-white">Analytics</h1>
         <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
            <TrendingUp size={16} />
         </div>
      </header>

      {/* Main Spend Chart */}
      <div className="bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 mb-6 border border-white/10 shadow-xl relative overflow-hidden">
        <h2 className="text-sm font-semibold text-slate-200 mb-6">Total Spend (This Month)</h2>
        <div className="flex items-center justify-center mb-8 relative">
           {/* Mock Donut Chart */}
           <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 100 100">
             <circle cx="50" cy="50" r="40" stroke="#1e293b" strokeWidth="12" fill="none" />
             {/* Travel */}
             <circle cx="50" cy="50" r="40" stroke="#3b82f6" strokeWidth="12" fill="none" strokeDasharray="251.2" strokeDashoffset={251.2 * (1 - 0.45)} />
             {/* Shopping - Requires offset calculation in real app, simplified for mock */}
             <circle cx="50" cy="50" r="40" stroke="#a855f7" strokeWidth="12" fill="none" strokeDasharray="251.2" strokeDashoffset={251.2 * (1 - 0.22)} transform="rotate(162 50 50)" />
             {/* Food */}
             <circle cx="50" cy="50" r="40" stroke="#f97316" strokeWidth="12" fill="none" strokeDasharray="251.2" strokeDashoffset={251.2 * (1 - 0.18)} transform="rotate(241 50 50)" />
             {/* Transfers */}
             <circle cx="50" cy="50" r="40" stroke="#22c55e" strokeWidth="12" fill="none" strokeDasharray="251.2" strokeDashoffset={251.2 * (1 - 0.15)} transform="rotate(306 50 50)" />
           </svg>
           <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold font-hanken">$9,400</span>
              <span className="text-xs text-slate-400">Total</span>
           </div>
        </div>

        <div className="space-y-3">
           {categories.map(cat => (
             <div key={cat.name} className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                   <div className={`w-3 h-3 rounded-full ${cat.color}`}></div>
                   <span className="text-sm text-slate-300">{cat.name}</span>
                </div>
                <div className="flex items-center gap-3">
                   <span className="text-sm font-mono text-white">${cat.amount}</span>
                   <span className="text-xs text-slate-500 w-8 text-right">{cat.percent}%</span>
                </div>
             </div>
           ))}
        </div>
      </div>

      {/* Savings Vaults */}
      <div className="flex justify-between items-center mb-4">
         <h2 className="text-sm font-semibold text-slate-200">Savings Vaults</h2>
         <button className="text-xs text-lime-400 font-medium">+ New Vault</button>
      </div>

      <div className="space-y-4">
         {vaults.map(vault => (
           <div key={vault.name} className="bg-slate-900/80 backdrop-blur-xl rounded-3xl p-5 border border-white/10 relative overflow-hidden group">
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${vault.color} opacity-10 blur-[40px] rounded-full group-hover:opacity-20 transition-opacity`}></div>

              <div className="flex justify-between items-start mb-4 relative z-10">
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300">
                       <Lock size={16} />
                    </div>
                    <div>
                       <h3 className="font-medium text-white">{vault.name}</h3>
                       <p className="text-xs text-slate-400">{vault.progress}% to goal</p>
                    </div>
                 </div>
                 <div className="text-right">
                    <div className="font-mono text-sm font-bold text-white">{vault.current} {vault.currency}</div>
                    <div className="text-xs text-slate-500 font-mono">of {vault.target}</div>
                 </div>
              </div>

              {/* Progress Bar */}
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden relative z-10">
                 <div className="h-full bg-lime-400 rounded-full" style={{ width: `${vault.progress}%` }}></div>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
}
