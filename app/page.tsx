"use client";

import { useRouter } from "next/navigation";
import {
  Rocket,
  Database,
  History,
  Activity,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSystemStatus } from "@/lib/hooks/useSystemStatus";

export default function CarDashboard() {
  const router = useRouter();
  const isOnline: boolean | null = useSystemStatus();

  return (
    <main className="min-h-screen bg-[#f8fafc] p-6 md:p-12 text-slate-900">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Activity className="text-white w-5 h-5" />
            </div>
            <span className="font-bold tracking-widest text-xs uppercase text-slate-500">
              System v2.0
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
            Fleet Intelligence{" "}
            <span className="text-blue-600">Portal</span>
          </h1>

          <p className="text-slate-500 max-w-2xl text-lg">
            Monitor, control, and analyze global car market data in real-time.
            Choose an operation below to begin.
          </p>
        </header>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* SCRAPER CARD */}
          <div className="group relative bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Rocket size={120} />
            </div>

            <div className="relative z-10">
              <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
                <Rocket size={28} />
              </div>

              <h2 className="text-2xl font-bold mb-3">Scraper Engine</h2>

              <p className="text-slate-500 mb-8 leading-relaxed">
                Configure target locations, set booking windows, and launch new
                extraction sequences.
              </p>

              <Button
                onClick={() => router.push("/admin/scraper")}
                disabled={isOnline === false}
                className="w-full bg-slate-900 hover:bg-orange-600 text-white py-6 rounded-xl font-bold gap-2 group disabled:opacity-40"
              >
                Launch Scraper
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>

          {/* DATA CARD */}
          <div className="group relative bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Database size={120} />
            </div>

            <div className="relative z-10">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Database size={28} />
              </div>

              <h2 className="text-2xl font-bold mb-3">Data Warehouse</h2>

              <p className="text-slate-500 mb-8 leading-relaxed">
                Browse, filter, and analyze all collected vehicle data and market
                price trends.
              </p>

              <Button
                onClick={() => router.push("/cars")}
                variant="outline"
                className="w-full border-2 border-slate-200 hover:border-blue-600 hover:bg-blue-50 text-slate-900 py-6 rounded-xl font-bold gap-2"
              >
                Explore Records
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

        </div>

        {/* FOOTER */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row gap-6 justify-between items-center">
          <div className="flex gap-8 items-center">
            <button
              onClick={() => router.push("/admin/history")}
              className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition"
            >
              <History size={18} /> View History
            </button>

            <div className="h-5 w-px bg-slate-300 hidden md:block" />

            {/* SYSTEM STATUS */}
            <div
              className={`flex items-center gap-2 text-sm font-semibold transition-colors duration-500 ${
                isOnline === null
                  ? "text-slate-400"
                  : isOnline
                  ? "text-emerald-600"
                  : "text-red-600"
              }`}
            >
              <div
                className={`w-2 h-2 rounded-full ${
                  isOnline === null
                    ? "bg-slate-300"
                    : isOnline
                    ? "bg-emerald-500 animate-pulse"
                    : "bg-red-500"
                }`}
              />

              {isOnline === null && "Connecting to Engine…"}
              {isOnline === true && "System Online"}
              {isOnline === false && "System Offline (Backend Down)"}
            </div>
          </div>

          <p className="text-slate-400 text-xs font-mono tracking-tighter">
            PROPRIETARY DATA EXTRACTION INTERFACE • 2025
          </p>
        </div>
      </div>
    </main>
  );
}
