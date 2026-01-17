import { RefObject } from "react";

interface Log {
  msg: string;
  level: string;
  time: string;
}

interface Props {
  logs: Log[];
  logEndRef: RefObject<HTMLDivElement | null>;
}

export function LogsTerminal({ logs, logEndRef }: Props) {
  return (
    <div className="bg-slate-900 rounded-xl p-6 shadow-xl">
      <h2 className="text-blue-400 font-mono text-sm mb-4">
        Live Execution Logs
      </h2>

      <div className="h-86 overflow-y-auto font-mono text-xs space-y-1 text-white">
        {logs.length ? (
          logs.map((log, i) => (
            <div key={i} className="flex gap-4">
              <span className="text-slate-500">
                {new Date(log.time).toLocaleTimeString()}
              </span>
              <span>{log.msg}</span>
            </div>
          ))
        ) : (
          <p className="text-slate-600 italic">
            Standing by for execution command...
          </p>
        )}

        {/* Always valid now */}
        <div ref={logEndRef} />
      </div>
    </div>
  );
}
