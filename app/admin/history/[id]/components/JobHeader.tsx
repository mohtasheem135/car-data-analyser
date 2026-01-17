import { ScraperJob } from "@/lib/types/scraper";
import Link from "next/link";

export function JobHeader({
  summary,
}: {
  summary: ScraperJob;
}) {
  return (
    <div className="flex justify-between mb-8">
      <div>
        <Link
          href="/admin/history"
          className="text-blue-600 text-sm hover:underline"
        >
          ← Back to History
        </Link>

        <h1 className="text-3xl font-black">
          Job Audit <span className="text-gray-400">#{summary.id}</span>
        </h1>

        <p className="text-sm text-gray-500 font-mono">
          {new Date(summary.start_time).toLocaleString()}
        </p>
      </div>

      <span
        className={`px-6 py-2 rounded-xl font-bold uppercase border h-fit
          ${
            summary.status === "completed"
              ? "bg-green-50 border-green-200 text-green-700"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
      >
        {summary.status}
      </span>
    </div>
  );
}
