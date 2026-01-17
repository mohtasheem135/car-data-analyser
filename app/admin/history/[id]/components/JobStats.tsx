import { ScraperJob, ScraperSegment } from "@/lib/types/scraper";

export function JobStats({
  summary,
  segments,
}: {
  summary: ScraperJob;
  segments: ScraperSegment[];
}) {
  const uniqueWindows = new Set(segments.map(s => s.window));
  const totalResults = segments.reduce(
    (acc, s) => acc + s.count,
    0
  );

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <Stat label="Target Locations" value={summary.total_locations} />
      <Stat label="Windows Active" value={uniqueWindows.size} />
      <Stat label="Total Results" value={totalResults} highlight />
      <Stat label="Data Source" value="TURO" highlight />
    </div>
  );
}

function Stat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: number | string;
  highlight?: boolean;
}) {
  return (
    <div className="bg-white p-4 rounded-xl border shadow-sm">
      <p className="text-[10px] text-gray-400 font-bold uppercase">
        {label}
      </p>
      <p
        className={`text-2xl font-black ${
          highlight ? "text-blue-600" : ""
        }`}
      >
        {value}
      </p>
    </div>
  );
}
