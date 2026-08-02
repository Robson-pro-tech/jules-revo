import type { Metadata } from "next";
import { Inter, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import BottomNav from "./components/BottomNav";
import { Wifi, Battery, Signal } from "lucide-react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Kinetic Ledger - Global Wallet",
  description: "Modern, global cross-border mobile banking app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${hanken.variable} ${jetbrains.variable} antialiased bg-slate-950 text-white min-h-screen flex items-center justify-center relative overflow-hidden`}
      >
        {/* Radial Background Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-lime-400/15 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-violet-600/15 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />

        {/* Mobile Device Container */}
        <div className="relative w-full h-full min-h-screen md:min-h-0 md:h-[850px] md:w-[400px] md:rounded-[40px] md:border-[8px] md:border-slate-800 bg-slate-900/40 backdrop-blur-2xl md:shadow-2xl overflow-hidden flex flex-col">

          {/* Mock Status Bar */}
          <div className="flex justify-between items-center px-6 py-3 text-[11px] font-medium text-white z-50">
            <span>9:41</span>
            <div className="flex items-center gap-1.5">
               <Signal size={14} />
               <Wifi size={14} />
               <Battery size={16} />
            </div>
          </div>

          {/* Dynamic Island / Notch Mock for Desktop Bezel */}
          <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-3xl z-50"></div>

          <main className="flex-1 overflow-y-auto pb-24 scrollbar-hide relative z-10">
            {children}
          </main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
