import { ScraperLog } from "@/lib/types/scraper";

export function EventLogs({
  logs,
}: {
  logs: ScraperLog[];
}) {
  return (
    <section>
      <h2 className="text-lg font-bold mb-4">
        📑 Event Timeline Logs
      </h2>

      <div className="bg-slate-900 rounded-2xl p-6 h-[650px] overflow-y-auto font-mono text-xs">
        {logs.length ? (
          <div className="space-y-3">
            {logs.map((log, i) => (
              <div
                key={i}
                className="flex gap-4 border-l border-slate-700 pl-4"
              >
                <span className="text-slate-500">
                  {new Date(log.time).toLocaleTimeString()}
                </span>
                <span
                  className={
                    log.level === "SUCCESS"
                      ? "text-emerald-400 font-bold"
                      : log.level === "ERROR"
                      ? "text-red-400"
                      : log.level === "COOLDOWN"
                      ? "text-amber-400"
                      : "text-slate-300"
                  }
                >
                  {log.msg}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-600 italic text-center py-20">
            No internal logs captured for this session.
          </p>
        )}
      </div>
    </section>
  );
}
