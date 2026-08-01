"use client";

import { useState } from "react";
import { Eye, EyeOff, Snowflake, Globe, ShieldAlert, RefreshCw } from "lucide-react";

export default function Cards() {
  const [showCVV, setShowCVV] = useState(false);
  const [isFrozen, setIsFrozen] = useState(false);
  const [onlineEnabled, setOnlineEnabled] = useState(true);
  const [intlEnabled, setIntlEnabled] = useState(true);
  const [linkedWallet, setLinkedWallet] = useState("USD");

  return (
    <div className="p-4 md:p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-hanken font-bold text-white mb-6">Card Center</h1>

      {/* Virtual Card Container */}
      <div className={`relative w-full aspect-[1.586/1] rounded-2xl p-6 mb-8 transition-all duration-300 ${
        isFrozen ? "opacity-75 grayscale" : ""
      }`}>
        {/* Card Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 rounded-2xl border border-slate-600 shadow-2xl overflow-hidden">
           {/* Decorative elements */}
           <div className="absolute -top-10 -right-10 w-40 h-40 bg-lime-400/20 blur-3xl rounded-full"></div>
           <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
        </div>

        {/* Card Content */}
        <div className="relative h-full flex flex-col justify-between z-10">
          <div className="flex justify-between items-start">
            <div className="font-hanken font-bold text-xl tracking-wider text-white drop-shadow-md">Kinetic Ledger</div>
            <div className="text-lime-400 font-bold italic text-lg drop-shadow-md">VISA</div>
          </div>

          <div className="space-y-4">
            <div className="font-mono text-2xl tracking-[0.2em] text-slate-100 drop-shadow-md">
              **** **** **** 8824
            </div>
            <div className="flex justify-between items-end">
              <div>
                <div className="text-[10px] text-slate-300 uppercase tracking-widest mb-1">Cardholder</div>
                <div className="font-mono text-sm text-white tracking-wider">ALEX RIVERA</div>
              </div>
              <div className="flex gap-6">
                <div>
                  <div className="text-[10px] text-slate-300 uppercase tracking-widest mb-1">Expires</div>
                  <div className="font-mono text-sm text-white tracking-wider">09/27</div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-[10px] text-slate-300 uppercase tracking-widest mb-1">CVV</div>
                  <div className="flex items-center gap-2">
                     <span className="font-mono text-sm text-white tracking-wider w-8">
                       {showCVV ? "492" : "***"}
                     </span>
                     <button onClick={() => setShowCVV(!showCVV)} className="text-lime-400 hover:text-lime-300">
                        {showCVV ? <EyeOff size={14} /> : <Eye size={14} />}
                     </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Frozen Overlay */}
        {isFrozen && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm rounded-2xl flex items-center justify-center z-20">
            <div className="bg-slate-800 px-4 py-2 rounded-full font-medium text-white flex items-center gap-2 border border-slate-600">
              <Snowflake size={16} className="text-blue-400" />
              Card Frozen
            </div>
          </div>
        )}
      </div>

      {/* Wallet Linking */}
      <div className="bg-slate-800 rounded-xl p-5 border border-slate-700 mb-6">
        <h3 className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wider">Linked Wallet (Auto-Debit)</h3>
        <select
          value={linkedWallet}
          onChange={(e) => setLinkedWallet(e.target.value)}
          className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white font-mono outline-none focus:border-lime-400 transition-colors"
        >
          <option value="USD">🇺🇸 USD - Balance: $12,450.00 (Primary)</option>
          <option value="EUR">🇪🇺 EUR - Balance: €4,230.50</option>
          <option value="GBP">🇬🇧 GBP - Balance: £850.25</option>
        </select>
        <p className="text-xs text-slate-500 mt-2">Card will automatically debit from this wallet based on merchant currency if possible, otherwise defaults to linked wallet.</p>
      </div>

      {/* Security Controls */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 mb-6 overflow-hidden">
        <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800/50">
          <h3 className="font-medium text-slate-200">Security Controls</h3>
        </div>

        {/* Toggles */}
        <div className="divide-y divide-slate-700/50">
          <label className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-700/30 transition-colors">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${isFrozen ? "bg-blue-500/20 text-blue-400" : "bg-slate-700 text-slate-300"}`}>
                <Snowflake size={18} />
              </div>
              <div>
                <div className="font-medium text-slate-200">Freeze Card</div>
                <div className="text-xs text-slate-500">Temporarily block all transactions</div>
              </div>
            </div>
            <div className={`w-12 h-6 rounded-full p-1 transition-colors ${isFrozen ? "bg-lime-400" : "bg-slate-700"}`}>
              <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${isFrozen ? "translate-x-6" : "translate-x-0"}`}></div>
            </div>
            {/* Hidden actual checkbox for accessibility/state if needed, handling via div click is simpler for mock */}
            <input type="checkbox" className="hidden" checked={isFrozen} onChange={(e) => setIsFrozen(e.target.checked)} />
          </label>

          <label className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-700/30 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-slate-700 text-slate-300">
                <ShieldAlert size={18} />
              </div>
              <div>
                <div className="font-medium text-slate-200">Online Transactions</div>
                <div className="text-xs text-slate-500">Allow internet purchases</div>
              </div>
            </div>
             <div className={`w-12 h-6 rounded-full p-1 transition-colors ${onlineEnabled ? "bg-lime-400" : "bg-slate-700"}`}>
              <div className={`w-4 h-4 rounded-full bg-slate-900 shadow-sm transition-transform ${onlineEnabled ? "translate-x-6" : "translate-x-0"}`}></div>
            </div>
            <input type="checkbox" className="hidden" checked={onlineEnabled} onChange={(e) => setOnlineEnabled(e.target.checked)} />
          </label>

          <label className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-700/30 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-slate-700 text-slate-300">
                <Globe size={18} />
              </div>
              <div>
                <div className="font-medium text-slate-200">International Use</div>
                <div className="text-xs text-slate-500">Allow foreign transactions</div>
              </div>
            </div>
            <div className={`w-12 h-6 rounded-full p-1 transition-colors ${intlEnabled ? "bg-lime-400" : "bg-slate-700"}`}>
              <div className={`w-4 h-4 rounded-full bg-slate-900 shadow-sm transition-transform ${intlEnabled ? "translate-x-6" : "translate-x-0"}`}></div>
            </div>
            <input type="checkbox" className="hidden" checked={intlEnabled} onChange={(e) => setIntlEnabled(e.target.checked)} />
          </label>
        </div>
      </div>

      {/* Replace Card */}
      <button className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-4 rounded-xl border border-slate-700 transition-colors">
        <RefreshCw size={18} />
        Replace Virtual Card
      </button>

    </div>
  );
}
