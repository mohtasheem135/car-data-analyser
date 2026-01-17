import { ScraperSegment } from "@/lib/types/scraper";

export function JobConfig({
  segments,
}: {
  segments: ScraperSegment[];
}) {
  const locations = [...new Set(segments.map(s => s.location))];
  const windows = [...new Set(segments.map(s => s.window))];

  return (
    <section>
      <h2 className="text-lg font-bold mb-4">⚙️ Job Configuration</h2>

      <div className="bg-white border rounded-xl p-5 space-y-5 shadow-sm">
        <div>
          <p className="text-[10px] text-gray-400 font-bold uppercase mb-2">
            Locations
          </p>
          <div className="flex flex-wrap gap-2">
            {locations.map(l => (
              <span
                key={l}
                className="bg-gray-100 px-3 py-1 rounded-lg text-xs border"
              >
                {l}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[10px] text-gray-400 font-bold uppercase mb-2">
            Booking Windows
          </p>
          <div className="flex flex-wrap gap-2">
            {windows.map(w => (
              <span
                key={w}
                className="bg-blue-50 text-blue-700 px-3 py-1 rounded-lg text-xs font-bold capitalize border"
              >
                {w.replace("_", " ")}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
