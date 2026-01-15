import { TARGET_LABELS } from '@/lib/constants/common';
import { formatDateTime } from '@/lib/utils/time-utils';

export const AvailabilityMatrix = ({ sortedGroupKeys, groupedScans }: any) => {
    return (
        <section className="mb-12">
            <div className="flex justify-between items-end mb-4">
                <div>
                    <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                        Availability Intelligence
                    </h2>
                    <p className="text-[10px] text-slate-500 font-medium">
                        Grouped by Job ID with 2-min temporal fallback
                    </p>
                </div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                    {sortedGroupKeys.length} Scans Found
                </span>
            </div>

            <div className="grid grid-cols-1 gap-4 max-h-[600px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-200">
                {sortedGroupKeys.map((key: string) => (
                    <SessionRow 
                        key={key} 
                        sessionKey={key} 
                        snapshots={groupedScans[key]} 
                    />
                ))}
            </div>
        </section>
    );
};

const SessionRow = ({ sessionKey, snapshots }: { sessionKey: string, snapshots: any[] }) => {
    const isJobLinked = sessionKey.startsWith('job-');
    const sessionDisplayTime = new Date(
        Math.min(...snapshots.map(s => new Date(s.scraped_at).getTime()))
    );

    return (
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 flex flex-col md:flex-row md:items-center gap-6 hover:border-blue-200 transition-all">
            <div className="min-w-[160px]">
                <div className="flex items-center gap-2 mb-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                        {isJobLinked ? 'System Job' : 'Legacy Scan'}
                    </p>
                    {isJobLinked && (
                        <span className="text-[10px] bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded font-bold">
                            #{sessionKey.split('-')[1]}
                        </span>
                    )}
                </div>
                <p className="text-sm font-black text-slate-700">
                    {formatDateTime(sessionDisplayTime)}
                </p>
            </div>

            <div className="flex-1 grid grid-cols-3 gap-3">
                {TARGET_LABELS.map(label => {
                    const match = snapshots.find(s => s.search_label === label);
                    return (
                        <div
                            key={label}
                            className={`relative p-3 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${
                                match ? 'bg-white border-emerald-500 shadow-sm' : 'bg-slate-100 border-dashed border-slate-200 opacity-50'
                            }`}
                        >
                            <span className="text-[9px] font-black uppercase tracking-tighter text-slate-400">
                                {label.replace('_', ' ')}
                            </span>
                            {match ? (
                                <div className="flex flex-col items-center">
                                    <span className="text-lg font-black text-emerald-600">${match.avg_daily_price}</span>
                                    <span className="text-[8px] text-slate-400 font-bold">{match.search_location}</span>
                                </div>
                            ) : (
                                <span className="text-xs font-bold text-slate-400 py-1.5 italic">Booked</span>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};