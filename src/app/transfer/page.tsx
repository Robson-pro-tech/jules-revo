"use client";

import { useState } from "react";
import { ArrowDownUp, CheckCircle2, Building, Smartphone, Zap } from "lucide-react";

export default function Transfer() {
  const [amount, setAmount] = useState("1000");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("KES");
  const [selectedMethod, setSelectedMethod] = useState("mobile");

  // Mock exchange rates relative to USD
  const rates: Record<string, number> = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    KES: 132.50,
    NGN: 1550.00,
    BRL: 4.95,
  };

  const getConvertedAmount = () => {
    const fromRate = rates[fromCurrency] || 1;
    const toRate = rates[toCurrency] || 1;
    const value = parseFloat(amount) || 0;
    return ((value / fromRate) * toRate).toFixed(2);
  };

  const getMethods = () => {
    if (toCurrency === "KES" || toCurrency === "NGN") {
      return [
        { id: "mobile", name: "Mobile Money", desc: "M-Pesa, MTN, Airtel", icon: Smartphone, time: "Instant" },
        { id: "bank", name: "Local Bank Transfer", desc: "Direct to account", icon: Building, time: "1-2 days" },
      ];
    } else if (toCurrency === "EUR" || toCurrency === "GBP") {
       return [
        { id: "instant", name: "SEPA / FPS Instant", desc: "Instant transfer", icon: Zap, time: "Instant" },
        { id: "bank", name: "Standard Bank", desc: "Direct to account", icon: Building, time: "1-2 days" },
      ];
    }
    return [
      { id: "wire", name: "Wire Transfer", desc: "International Wire", icon: Building, time: "2-3 days" }
    ];
  };

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-hanken font-bold text-white mb-6">Send Money Globally</h1>

      {/* Converter Section */}
      <div className="bg-slate-800 rounded-3xl p-6 mb-6 border border-slate-700 relative">
        {/* From */}
        <div className="mb-4">
          <label className="text-sm text-slate-400 mb-2 block">You Send</label>
          <div className="flex bg-slate-900 rounded-xl border border-slate-700 overflow-hidden focus-within:border-lime-400 transition-colors">
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="bg-transparent text-white font-mono font-medium p-4 border-r border-slate-700 outline-none"
            >
              {Object.keys(rates).map(c => <option key={c} value={c} className="bg-slate-800">{c}</option>)}
            </select>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-transparent text-white font-hanken text-2xl p-4 w-full outline-none text-right placeholder-slate-600"
              placeholder="0.00"
            />
          </div>
        </div>

        {/* Swap Button & Rate */}
        <div className="flex items-center gap-4 my-6 relative">
          <div className="flex-1 h-[1px] bg-slate-700"></div>
          <button className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center text-lime-400 hover:bg-slate-600 transition-colors z-10">
            <ArrowDownUp size={18} />
          </button>
          <div className="flex-1 h-[1px] bg-slate-700"></div>
          <div className="absolute left-1/2 -translate-x-1/2 top-10 text-xs font-mono text-slate-400 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
             1 {fromCurrency} = {(rates[toCurrency]/rates[fromCurrency]).toFixed(4)} {toCurrency}
          </div>
        </div>

        {/* To */}
        <div className="mt-8">
          <label className="text-sm text-slate-400 mb-2 block">Recipient Gets</label>
          <div className="flex bg-slate-900 rounded-xl border border-slate-700 overflow-hidden">
             <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="bg-transparent text-white font-mono font-medium p-4 border-r border-slate-700 outline-none"
            >
              {Object.keys(rates).map(c => <option key={c} value={c} className="bg-slate-800">{c}</option>)}
            </select>
            <div className="bg-transparent text-white font-hanken text-2xl p-4 w-full text-right bg-slate-900/50">
              {getConvertedAmount()}
            </div>
          </div>
        </div>
      </div>

      {/* Fee Breakdown */}
      <div className="px-4 py-3 bg-slate-800/50 rounded-xl border border-slate-700 mb-8 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-slate-400">Transfer Fee</span>
          <span className="text-white font-mono">0.00 {fromCurrency}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-400">FX Markup</span>
          <span className="text-white font-mono">0.25%</span>
        </div>
        <div className="h-[1px] bg-slate-700 my-1"></div>
        <div className="flex justify-between font-medium">
          <span className="text-slate-300">Total to Pay</span>
          <span className="text-white font-mono font-bold">{amount || "0"} {fromCurrency}</span>
        </div>
      </div>

      {/* Delivery Methods */}
      <h2 className="text-lg font-hanken font-bold text-white mb-4">Delivery Method</h2>
      <div className="space-y-3 mb-8">
        {getMethods().map((method) => {
          const Icon = method.icon;
          const isSelected = selectedMethod === method.id;
          return (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all ${
                isSelected
                  ? "bg-slate-700 border-lime-400"
                  : "bg-slate-800 border-slate-700 hover:border-slate-600"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isSelected ? "bg-lime-400 text-slate-900" : "bg-slate-700 text-slate-300"}`}>
                  <Icon size={20} />
                </div>
                <div>
                  <div className={`font-medium ${isSelected ? "text-white" : "text-slate-200"}`}>{method.name}</div>
                  <div className="text-xs text-slate-400">{method.desc}</div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                 <div className="text-xs font-medium text-slate-300 bg-slate-900 px-2 py-1 rounded-md">{method.time}</div>
                 {isSelected && <CheckCircle2 size={16} className="text-lime-400" />}
              </div>
            </button>
          )
        })}
      </div>

      {/* Action Button */}
      <button className="w-full bg-lime-400 hover:bg-lime-500 text-slate-900 font-bold py-4 rounded-xl text-lg transition-colors">
        Review & Send
      </button>
    </div>
  );
}
