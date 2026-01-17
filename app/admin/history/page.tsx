"use client";

import { useScraperHistory } from "@/lib/hooks/useScraperHistory";
import Link from "next/link";

export default function HistoryPage() {
  const {
    history,
    isLoading,
    isRefreshing,
    error,
    refresh,
  } = useScraperHistory();

  const calculateDuration = (
    start: string,
    end: string | null
  ) => {
    if (!end) return "Running...";
    const duration =
      new Date(end).getTime() - new Date(start).getTime();
    const minutes = Math.floor(duration / 60000);
    const seconds = Math.floor((duration % 60000) / 1000);
    return `${minutes}m ${seconds}s`;
  };

  return (
    <div className="p-8 max-w-6xl mx-auto min-h-screen bg-gray-50 text-black">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <Link
            href="/admin/scraper"
            className="text-blue-600 mb-2 block text-sm hover:underline"
          >
            ← Back to Scraper
          </Link>
          <h1 className="text-3xl font-black italic">
            📜 SYSTEM HISTORY
          </h1>
        </div>

        <button
          onClick={() => refresh()}
          disabled={isRefreshing}
          className="bg-white border px-6 py-2 rounded-xl shadow-sm hover:bg-gray-50 font-bold transition active:scale-95 disabled:opacity-50"
        >
          {isRefreshing ? "Refreshing..." : "Refresh Logs"}
        </button>
      </div>

      {/* ERROR STATE */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6">
          ⚠️ Error: {error.message}
        </div>
      )}

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr className="text-[10px] uppercase font-black text-gray-400 tracking-widest">
              <th className="p-4">ID</th>
              <th className="p-4">Status</th>
              <th className="p-4">Locs</th>
              <th className="p-4">Started</th>
              <th className="p-4">Duration</th>
              <th className="p-4 text-right">Details</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
              <tr>
                <td
                  colSpan={6}
                  className="p-20 text-center text-gray-400 font-mono italic"
                >
                  Syncing with database...
                </td>
              </tr>
            ) : (
              history && history?.map(job => (
                <tr
                  key={job.id}
                  className="hover:bg-blue-50/30 transition group"
                >
                  <td className="p-4 font-mono font-bold text-gray-400 group-hover:text-blue-600">
                    #{job.id}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase border
                        ${
                          job.status === "completed"
                            ? "bg-green-50 border-green-200 text-green-700"
                            : job.status === "failed"
                            ? "bg-red-50 border-red-200 text-red-700"
                            : "bg-blue-50 border-blue-200 text-blue-700"
                        }`}
                    >
                      {job.status}
                    </span>
                  </td>

                  <td className="p-4 text-sm font-medium">
                    {job.total_locations}
                  </td>

                  <td className="p-4 text-xs text-gray-500">
                    {new Date(job.start_time).toLocaleString()}
                  </td>

                  <td className="p-4 text-xs font-mono text-gray-400">
                    {calculateDuration(
                      job.start_time,
                      job.end_time
                    )}
                  </td>

                  <td className="p-4 text-right">
                    <Link
                      href={`/admin/history/${job.id}`}
                      className="bg-gray-900 text-white px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-600 transition"
                    >
                      VIEW AUDIT
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
