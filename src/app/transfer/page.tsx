"use client";

import { useState } from "react";
import { ArrowDownUp, ArrowUpRight, CheckCircle2, Building, Smartphone, Zap } from "lucide-react";

export default function Transfer() {
  const [amount, setAmount] = useState("1000");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("KES");
  const [selectedMethod, setSelectedMethod] = useState("mobile");

  // Extended currencies with flags
  const currencies = [
    { code: "USD", flag: "🇺🇸", rate: 1 },
    { code: "EUR", flag: "🇪🇺", rate: 0.92 },
    { code: "GBP", flag: "🇬🇧", rate: 0.79 },
    { code: "KES", flag: "🇰🇪", rate: 132.50 },
    { code: "NGN", flag: "🇳🇬", rate: 1550.00 },
    { code: "XAF", flag: "🇨🇲", rate: 605.50 }, // Example CEMAC region
  ];

  const getConvertedAmount = () => {
    const from = currencies.find(c => c.code === fromCurrency) || currencies[0];
    const to = currencies.find(c => c.code === toCurrency) || currencies[3];
    const value = parseFloat(amount) || 0;
    return ((value / from.rate) * to.rate).toFixed(2);
  };

  const getExchangeRateText = () => {
    const from = currencies.find(c => c.code === fromCurrency) || currencies[0];
    const to = currencies.find(c => c.code === toCurrency) || currencies[3];
    return `1 ${fromCurrency} = ${(to.rate/from.rate).toFixed(4)} ${toCurrency}`;
  };

  const getMethods = () => {
    if (toCurrency === "KES" || toCurrency === "NGN" || toCurrency === "XAF") {
      return [
        { id: "mobile", name: "Mobile Money", desc: "M-Pesa, MTN, Airtel", icon: Smartphone, time: "Instant" },
        { id: "bank", name: "Local Bank", desc: "Direct to account", icon: Building, time: "1-2 days" },
      ];
    } else if (toCurrency === "EUR" || toCurrency === "GBP") {
       return [
        { id: "instant", name: "SEPA / FPS", desc: "Instant transfer", icon: Zap, time: "Instant" },
      ];
    }
    return [
      { id: "wire", name: "Wire Transfer", desc: "International Wire", icon: Building, time: "2-3 days" }
    ];
  };

  return (
    <div className="p-6">
      <header className="flex justify-between items-center mb-8 pt-4">
         <h1 className="text-xl font-hanken font-bold text-white">Global Transfer</h1>
         <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
         </div>
      </header>

      {/* Converter Section - Glassmorphism */}
      <div className="bg-slate-800/40 backdrop-blur-xl rounded-[32px] p-2 border border-white/10 mb-8 shadow-xl relative">
        {/* From */}
        <div className="bg-white/5 rounded-3xl p-5 mb-2 hover:bg-white/10 transition-colors">
          <label className="text-xs font-medium text-slate-400 mb-2 block uppercase tracking-wider">You Send</label>
          <div className="flex justify-between items-center">
            <div className="relative group">
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                className="appearance-none bg-black/20 hover:bg-black/40 border border-white/5 rounded-2xl pl-3 pr-8 py-2 text-white font-mono font-medium outline-none cursor-pointer backdrop-blur-md transition-all"
              >
                {currencies.map(c => <option key={c.code} value={c.code} className="bg-slate-900">{c.flag} {c.code}</option>)}
              </select>
              <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
            </div>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-transparent text-white font-hanken text-3xl md:text-4xl w-1/2 outline-none text-right placeholder-slate-600 font-bold tracking-tight"
              placeholder="0"
            />
          </div>
        </div>

        {/* Swap Button & Rate */}
        <div className="absolute top-1/2 left-8 -translate-y-1/2 flex items-center gap-3 z-10">
          <button className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-lime-400 border border-white/10 shadow-lg hover:rotate-180 transition-transform duration-500">
            <ArrowDownUp size={16} />
          </button>
          <div className="text-[10px] font-mono text-lime-400 bg-lime-400/10 px-2 py-1 rounded-full border border-lime-400/20 backdrop-blur-md">
             {getExchangeRateText()}
          </div>
        </div>

        {/* To */}
        <div className="bg-white/5 rounded-3xl p-5 pt-8 hover:bg-white/10 transition-colors">
          <label className="text-xs font-medium text-slate-400 mb-2 block uppercase tracking-wider">Recipient Gets</label>
          <div className="flex justify-between items-center">
             <div className="relative group">
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                className="appearance-none bg-black/20 hover:bg-black/40 border border-white/5 rounded-2xl pl-3 pr-8 py-2 text-white font-mono font-medium outline-none cursor-pointer backdrop-blur-md transition-all"
              >
                {currencies.map(c => <option key={c.code} value={c.code} className="bg-slate-900">{c.flag} {c.code}</option>)}
              </select>
              <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
            </div>
            <div className="bg-transparent text-white font-hanken text-3xl md:text-4xl w-1/2 text-right font-bold tracking-tight">
              {getConvertedAmount()}
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Delivery Methods */}
      <h2 className="text-sm font-semibold text-slate-200 mb-3 px-1">Delivery Method</h2>
      <div className="space-y-2 mb-8">
        {getMethods().map((method) => {
          const Icon = method.icon;
          const isSelected = selectedMethod === method.id;
          return (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`w-full flex items-center justify-between p-4 rounded-3xl border backdrop-blur-xl transition-all duration-300 ${
                isSelected
                  ? "bg-lime-400/10 border-lime-400/50 shadow-[0_0_15px_rgba(209,255,38,0.1)]"
                  : "bg-white/5 border-white/5 hover:bg-white/10"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${isSelected ? "bg-lime-400 text-slate-900" : "bg-white/10 text-slate-300"}`}>
                  <Icon size={20} />
                </div>
                <div className="text-left">
                  <div className={`font-semibold ${isSelected ? "text-lime-400" : "text-white"}`}>{method.name}</div>
                  <div className="text-xs text-slate-400">{method.desc}</div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                 {isSelected ? (
                    <CheckCircle2 size={20} className="text-lime-400" />
                 ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-slate-600"></div>
                 )}
              </div>
            </button>
          )
        })}
      </div>

      {/* Floating CTA */}
      <div className="fixed bottom-24 left-6 right-6 md:absolute md:bottom-28 z-40">
        <button className="w-full bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold py-4 rounded-3xl text-lg transition-all shadow-[0_0_20px_rgba(209,255,38,0.3)] hover:scale-[1.02] active:scale-95 flex justify-center items-center gap-2">
          Review Transfer <ArrowUpRight size={20} />
        </button>
      </div>
    </div>
  );
}
