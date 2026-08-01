"use client";

import { useState } from "react";
import { Eye, EyeOff, Snowflake, Globe, ShieldAlert, Plus, Settings } from "lucide-react";

export default function Cards() {
  const [showCVV, setShowCVV] = useState(false);
  const [isFrozen, setIsFrozen] = useState(false);
  const [onlineEnabled, setOnlineEnabled] = useState(true);
  const [intlEnabled, setIntlEnabled] = useState(true);

  return (
    <div className="p-6">
      <header className="flex justify-between items-center mb-8 pt-4">
         <h1 className="text-xl font-hanken font-bold text-white">Cards</h1>
         <button className="w-10 h-10 bg-white/5 backdrop-blur-md rounded-full border border-white/10 flex items-center justify-center text-slate-300">
            <Plus size={20} />
         </button>
      </header>

      {/* Realistic 3D Virtual Card */}
      <div className="relative w-full max-w-[340px] mx-auto aspect-[1.586/1] mb-10 perspective-1000 group">
        <div className={`w-full h-full relative preserve-3d transition-all duration-500 hover:rotate-y-12 hover:rotate-x-12 ${isFrozen ? "grayscale opacity-80" : ""}`}>

          {/* Main Card Body (Mesh Gradient/Metallic) */}
          <div className="absolute inset-0 bg-slate-900 rounded-[24px] border border-white/20 shadow-2xl overflow-hidden backdrop-blur-xl">
             {/* Mesh Gradient Glows */}
             <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-slate-700 via-slate-900 to-black opacity-80"></div>
             <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-lime-400/30 blur-[60px] rounded-full mix-blend-screen"></div>
             <div className="absolute -top-20 -left-10 w-48 h-48 bg-violet-500/20 blur-[50px] rounded-full mix-blend-screen"></div>

             {/* Glossy Overlay */}
             <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-50"></div>
             <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent transform -skew-y-12 origin-top-left"></div>

             {/* Content Layer */}
             <div className="relative h-full flex flex-col justify-between p-6 z-10">
                {/* Top Row: Brand & Contactless */}
                <div className="flex justify-between items-start">
                   <div className="font-hanken font-bold text-lg tracking-widest text-white/90 drop-shadow-sm">KINETIC</div>
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/80"><path d="M8.5 22c1.4-1.2 2.5-3 3-5M11.5 22c1.8-1.5 3-3.6 3.5-6M14.5 22c2.2-1.9 3.5-4.5 4-7.5M17.5 22c2.7-2.4 4.5-5.9 4.5-10"/></svg>
                </div>

                {/* Middle: Chip & Number */}
                <div>
                   {/* Realistic EMV Chip */}
                   <div className="w-10 h-8 bg-gradient-to-br from-[#d4af37] via-[#f3e5ab] to-[#aa7c11] rounded-md mb-4 relative overflow-hidden border border-[#8a6309] shadow-inner">
                      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#8a6309]/50"></div>
                      <div className="absolute left-1/2 top-0 h-full w-[1px] bg-[#8a6309]/50"></div>
                      <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 border border-[#8a6309]/50 rounded-sm"></div>
                   </div>

                   <div className="font-mono text-xl tracking-[0.2em] text-white drop-shadow-md">
                     **** **** **** 8824
                   </div>
                </div>

                {/* Bottom Row: Name, Expiry, Brand Logo */}
                <div className="flex justify-between items-end">
                   <div>
                      <div className="font-mono text-sm text-white/90 tracking-widest uppercase">Alex Rivera</div>
                   </div>
                   <div className="flex gap-4 items-center">
                      <div className="text-right">
                         <div className="text-[8px] text-white/60 uppercase tracking-widest">Valid Thru</div>
                         <div className="font-mono text-xs text-white tracking-widest">09/27</div>
                      </div>
                      {/* Visa Logo Mock */}
                      <div className="text-lime-400 font-bold italic text-2xl drop-shadow-[0_0_8px_rgba(209,255,38,0.5)]">
                         VISA
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Quick Actions (Floating below card) */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-4 z-20">
           <button onClick={() => setShowCVV(!showCVV)} className="flex items-center gap-2 bg-slate-800/90 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-xs font-medium text-white shadow-xl hover:bg-slate-700 transition-colors">
              {showCVV ? <EyeOff size={14} /> : <Eye size={14} />} {showCVV ? "Hide Details" : "Show Details"}
           </button>
           <button className="flex items-center gap-2 bg-slate-800/90 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-xs font-medium text-white shadow-xl hover:bg-slate-700 transition-colors">
              <Settings size={14} /> Settings
           </button>
        </div>
      </div>

      {/* CVV Reveal Area (if active) */}
      {showCVV && (
         <div className="bg-lime-400/10 border border-lime-400/20 rounded-2xl p-4 mb-6 flex justify-between items-center animate-in fade-in slide-in-from-top-4">
            <div>
               <div className="text-xs text-lime-400/80 mb-1">CVV</div>
               <div className="font-mono text-2xl font-bold text-lime-400 tracking-widest">492</div>
            </div>
            <div className="text-right">
               <div className="text-xs text-lime-400/80 mb-1">Full Card Number</div>
               <div className="font-mono text-sm text-lime-400">4111 2222 3333 8824</div>
            </div>
         </div>
      )}

      {/* Security Controls - Glassmorphism */}
      <div className="mt-8">
        <h2 className="text-sm font-semibold text-slate-200 mb-3 px-1">Security</h2>
        <div className="bg-slate-800/30 backdrop-blur-xl rounded-[28px] border border-white/5 overflow-hidden">

          <label className="flex items-center justify-between p-5 cursor-pointer hover:bg-white/5 transition-colors border-b border-white/5">
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${isFrozen ? "bg-blue-500/20 text-blue-400" : "bg-white/10 text-slate-300"}`}>
                <Snowflake size={20} />
              </div>
              <div>
                <div className="font-medium text-slate-200">Freeze Card</div>
                <div className="text-xs text-slate-500">Temporarily block transactions</div>
              </div>
            </div>
            <div className={`w-12 h-7 rounded-full p-1 transition-colors ${isFrozen ? "bg-blue-500" : "bg-white/10"}`}>
              <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-300 ${isFrozen ? "translate-x-5" : "translate-x-0"}`}></div>
            </div>
            <input type="checkbox" className="hidden" checked={isFrozen} onChange={(e) => setIsFrozen(e.target.checked)} />
          </label>

          <label className="flex items-center justify-between p-5 cursor-pointer hover:bg-white/5 transition-colors border-b border-white/5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/10 text-slate-300 flex items-center justify-center">
                <Globe size={20} />
              </div>
              <div>
                <div className="font-medium text-slate-200">Online Payments</div>
                <div className="text-xs text-slate-500">Enable internet purchases</div>
              </div>
            </div>
            <div className={`w-12 h-7 rounded-full p-1 transition-colors ${onlineEnabled ? "bg-lime-400" : "bg-white/10"}`}>
              <div className={`w-5 h-5 rounded-full bg-slate-900 shadow-sm transition-transform duration-300 ${onlineEnabled ? "translate-x-5" : "translate-x-0"}`}></div>
            </div>
            <input type="checkbox" className="hidden" checked={onlineEnabled} onChange={(e) => setOnlineEnabled(e.target.checked)} />
          </label>

           <label className="flex items-center justify-between p-5 cursor-pointer hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/10 text-slate-300 flex items-center justify-center">
                <ShieldAlert size={20} />
              </div>
              <div>
                <div className="font-medium text-slate-200">Location Security</div>
                <div className="text-xs text-slate-500">Block cross-border fraud</div>
              </div>
            </div>
            <div className={`w-12 h-7 rounded-full p-1 transition-colors ${intlEnabled ? "bg-lime-400" : "bg-white/10"}`}>
              <div className={`w-5 h-5 rounded-full bg-slate-900 shadow-sm transition-transform duration-300 ${intlEnabled ? "translate-x-5" : "translate-x-0"}`}></div>
            </div>
            <input type="checkbox" className="hidden" checked={intlEnabled} onChange={(e) => setIntlEnabled(e.target.checked)} />
          </label>

        </div>
      </div>
    </div>
  );
}
