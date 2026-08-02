"use client";

import { ShieldCheck, Fingerprint, KeySquare, SmartphoneNfc, LogOut, ChevronRight } from "lucide-react";
import Image from "next/image";

export default function Profile() {
  return (
    <div className="p-6">
      <header className="flex justify-between items-center mb-8 pt-4">
         <h1 className="text-xl font-hanken font-bold text-white">Profile</h1>
      </header>

      {/* Identity Card */}
      <div className="bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-white/10 mb-6 flex flex-col items-center shadow-xl relative overflow-hidden">
         <div className="absolute top-0 w-full h-24 bg-gradient-to-b from-lime-400/10 to-transparent"></div>

         <div className="relative mb-4">
           <Image width={80} height={80} src="https://i.pravatar.cc/150?img=33" alt="Profile" className="w-20 h-20 rounded-full border-4 border-slate-900 object-cover z-10 relative" />
           <div className="absolute bottom-0 right-0 w-6 h-6 bg-lime-400 rounded-full border-2 border-slate-900 flex items-center justify-center z-20">
              <ShieldCheck size={12} className="text-slate-900" />
           </div>
         </div>

         <h2 className="text-xl font-bold text-white mb-1">Alex Rivera</h2>
         <p className="text-sm text-slate-400 font-mono mb-4">@arivera • Verified</p>

         <button className="bg-white/10 hover:bg-white/20 transition-colors text-white font-medium py-2 px-6 rounded-full text-sm border border-white/10">
            Edit Profile
         </button>
      </div>

      {/* Security Settings */}
      <h2 className="text-sm font-semibold text-slate-200 mb-3 px-1">Security & Access</h2>
      <div className="bg-slate-900/80 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden mb-6 shadow-xl">

         <div className="flex items-center justify-between p-5 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-xl bg-white/5 text-lime-400 flex items-center justify-center">
                  <Fingerprint size={20} />
               </div>
               <div>
                  <h3 className="font-medium text-white">Biometric Login</h3>
                  <p className="text-xs text-slate-400">Face ID & Touch ID</p>
               </div>
            </div>
            <div className="w-12 h-7 rounded-full p-1 bg-lime-400 transition-colors">
              <div className="w-5 h-5 rounded-full bg-slate-900 shadow-sm translate-x-5 transition-transform duration-300"></div>
            </div>
         </div>

         <div className="flex items-center justify-between p-5 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-xl bg-white/5 text-slate-300 flex items-center justify-center">
                  <KeySquare size={20} />
               </div>
               <div>
                  <h3 className="font-medium text-white">Passcode</h3>
                  <p className="text-xs text-slate-400">Change your PIN</p>
               </div>
            </div>
            <ChevronRight size={18} className="text-slate-500" />
         </div>

         <div className="flex items-center justify-between p-5 hover:bg-white/5 transition-colors cursor-pointer">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-xl bg-white/5 text-slate-300 flex items-center justify-center">
                  <SmartphoneNfc size={20} />
               </div>
               <div>
                  <h3 className="font-medium text-white">Trusted Devices</h3>
                  <p className="text-xs text-slate-400">Manage connected devices</p>
               </div>
            </div>
            <div className="flex items-center gap-2">
               <span className="text-xs font-medium text-slate-400 bg-white/5 px-2 py-1 rounded">2</span>
               <ChevronRight size={18} className="text-slate-500" />
            </div>
         </div>
      </div>

      {/* Danger Zone */}
      <button className="w-full bg-slate-900/80 backdrop-blur-xl border border-red-500/20 rounded-3xl p-5 flex items-center justify-center gap-2 text-red-500 font-medium hover:bg-red-500/10 transition-colors shadow-xl">
         <LogOut size={18} />
         Sign Out
      </button>

    </div>
  );
}
