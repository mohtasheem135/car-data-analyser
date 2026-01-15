// components/car-details/PriceHistoryTable.tsx
import { formatDateTime, formatDateRange } from '@/lib/utils/time-utils';

export const PriceHistoryTable = ({ history }: { history: any[] }) => {
    return (
        <section className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
                <h2 className="text-lg font-black tracking-tight">DETAILED SNAPSHOT LOGS</h2>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                    {history.length} Data Points
                </span>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="text-[10px] font-black uppercase text-slate-400 tracking-widest bg-white">
                            <th className="p-5">Timestamp</th>
                            <th className="p-5">Search Target</th>
                            <th className="p-5">Window Dates</th>
                            <th className="p-4">Price</th>
                            <th className="p-5 text-right">Label</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {history.map((item) => (
                            <tr key={item.id} className="hover:bg-blue-50/30 transition-colors group">
                                <td className="p-5 text-xs font-medium text-slate-500">
                                    {formatDateTime(item.scraped_at)}
                                </td>
                                <td className="p-5 text-sm font-bold text-slate-700">
                                    {item.search_location}
                                </td>
                                <td className="p-5 text-[11px] text-slate-500 font-mono">
                                    {formatDateRange(item.start_date, item.end_date)}
                                </td>
                                <td className="p-4">
                                    <span className="text-xl font-black text-emerald-600">
                                        ${item.avg_daily_price}
                                    </span>
                                </td>
                                <td className="p-5 text-right">
                                    <div className="flex flex-col items-end gap-1">
                                        <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-1 rounded-lg uppercase">
                                            {item.search_label}
                                        </span>
                                        {item.job_id && (
                                            <span className="text-[8px] text-blue-400 font-mono">JOB #{item.job_id}</span>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
};