import Link from "next/link";

export function ScraperHeader() {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
      <div>
        <Link
          href="/"
          className="text-blue-600 mb-2 block font-medium"
        >
          ← Back to Dashboard
        </Link>

        <h1 className="text-3xl font-bold tracking-tight">
          🚀 Scraper Command Center
        </h1>
      </div>

      <Link
        href="/admin/history"
        className="flex items-center gap-2 bg-white border border-gray-300 px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm hover:bg-gray-50 hover:border-blue-400 transition-all text-slate-700"
      >
        📜 View Scrape History
      </Link>
    </div>
  );
}
