"use client";
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ScraperWindow } from '@/lib/types/scraper';
import { useScraperControl } from '@/lib/hooks/useScraperControl';

interface LogEntry {
  msg: string;
  level: string;
  time: string;
}

export default function ScraperControlPage() {
  const [locations, setLocations] = useState<string[]>(["DFW Airport"]);
  const [newLocation, setNewLocation] = useState("");
  const [windows, setWindows] = useState<ScraperWindow[]>([
    { label: "last_minute", daysOut: 1, duration: 2, active: true },
    { label: "weekend", daysOut: 5, duration: 3, active: true },
    { label: "planner", daysOut: 30, duration: 7, active: true },
  ]);

  // THE HOOK
  const { logs, jobStatus, loading, startScrape, logEndRef } = useScraperControl();

  const handleAction = async () => {
    try {
      await startScrape(locations, windows);
    } catch (err) {
      alert("Execution Failed: Check console for details.");
    }
  };

  const addLocation = () => {
    if (newLocation && !locations.includes(newLocation)) {
      setLocations([...locations, newLocation]);
      setNewLocation("");
    }
  };

  const handleStartScrape = async () => {
    startScrape(locations, windows);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto text-black min-h-screen bg-gray-50">

      {/* HEADER WITH HISTORY BUTTON */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <Link href="/" className="text-blue-600 mb-2 block font-medium">← Back to Dashboard</Link>
          <h1 className="text-3xl font-bold tracking-tight">🚀 Scraper Command Center</h1>
        </div>
        
        {/* PRIMARY HISTORY ACCESS */}
        <Link 
          href="/admin/history" 
          className="flex items-center gap-2 bg-white border border-gray-300 px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm hover:bg-gray-50 hover:border-blue-400 transition-all text-slate-700"
        >
          📜 View Scrape History
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* LOCATIONS SECTION */}
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">📍 Target Locations</h2>
          <div className="flex gap-2 mb-4">
            <input
              className="flex-1 border border-gray-200 p-2 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
              placeholder="e.g. LAX Airport"
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addLocation()}
            />
            <button onClick={addLocation} className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-black transition">+</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {locations.map(loc => (
              <span key={loc} className="bg-orange-50 border border-orange-100 text-orange-800 px-3 py-1 rounded-lg flex items-center gap-2 text-sm font-medium">
                {loc}
                <button onClick={() => setLocations(locations.filter(l => l !== loc))} className="hover:text-red-600 font-bold">×</button>
              </span>
            ))}
          </div>
        </div>

        {/* WINDOWS SECTION */}
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">📅 Booking Rules</h2>
          <div className="space-y-3">
            {windows.map((win, idx) => (
              <div key={win.label} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                <div>
                  <p className="font-bold text-sm capitalize">{win.label.replace('_', ' ')}</p>
                  <p className="text-[10px] text-gray-500 uppercase tracking-tight">{win.daysOut}D lead • {win.duration}D trip</p>
                </div>
                <input
                  type="checkbox"
                  checked={win.active}
                  onChange={() => {
                    const newWins = [...windows];
                    newWins[idx].active = !newWins[idx].active;
                    setWindows(newWins);
                  }}
                  className="w-5 h-5 accent-orange-600 cursor-pointer"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LIVE EVENT LOGS (The Terminal) */}
      <div className="mt-8 bg-slate-900 rounded-xl p-6 shadow-2xl border-b-4 border-slate-800">
        <div className="flex justify-between items-center mb-4 border-b border-slate-700 pb-2">
          <h2 className="text-blue-400 font-mono text-sm font-bold uppercase tracking-widest">Live Execution Logs</h2>
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500"></div>
          </div>
        </div>

        <div className="h-80 overflow-y-auto font-mono text-xs leading-relaxed space-y-1 custom-scrollbar">
          {logs.length > 0 ? logs.map((log, i) => (
            <div key={i} className="flex gap-4 border-l-2 border-slate-800 pl-4 hover:bg-slate-800/50 py-0.5 transition">
              <span className="text-slate-500 whitespace-nowrap">{new Date(log.time).toLocaleTimeString()}</span>
              <span className={`
                ${log.level === 'SUCCESS' ? 'text-emerald-400' :
                  log.level === 'COOLDOWN' ? 'text-amber-400 font-italic' :
                    log.level === 'ERROR' ? 'text-red-400' : 'text-slate-300'}
              `}>
                {log.msg}
              </span>
            </div>
          )) : (
            <p className="text-slate-600 italic">No active job. Standing by for execution command...</p>
          )}
          <div ref={logEndRef} />
        </div>
      </div>

      <div className="mt-8">
        <button
          onClick={handleStartScrape}
          disabled={loading || locations.length === 0}
          className={`w-full py-4 rounded-xl font-bold text-lg text-white shadow-xl transition-all transform active:scale-[0.98] ${loading ? 'bg-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700'
            }`}
        >
          {loading ? "⚙️ RUNNING GLOBAL SCAN..." : `🚀 START MARKET SCAN (${locations.length} LOCATIONS)`}
        </button>
      </div>
    </div>
  );
}