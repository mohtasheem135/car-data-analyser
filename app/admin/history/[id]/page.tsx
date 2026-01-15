"use client";
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useJobDetails } from '@/lib/hooks/useScraper';

export default function JobDetailsPage() {
    const { id } = useParams();
    // Use our custom hook
    const { data: details, loading, error } = useJobDetails(id as string);
    if (loading) return <div className="p-10 text-center font-mono animate-pulse">📡 Fetching Audit Logs...</div>;
    if (error || !details) return <div className="p-10 text-center text-red-500">❌ Error: {error}</div>;

    return (
        <div className="p-8 max-w-6xl mx-auto text-black min-h-screen bg-gray-50">
            {/* TOP NAVIGATION & HEADER */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                    <Link href="/admin/history" className="text-blue-600 mb-2 block font-medium hover:underline">← Back to History</Link>
                    <h1 className="text-3xl font-black tracking-tight">Job Audit <span className="text-gray-400">#00{details.summary.id}</span></h1>
                    <p className="text-gray-500 text-sm font-mono">{new Date(details.summary.start_time).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="text-right hidden md:block">
                        <p className="text-[10px] uppercase font-bold text-gray-400 leading-none">Final Status</p>
                        <p className={`text-lg font-black ${details.summary.status === 'completed' ? 'text-green-600' : 'text-red-600'}`}>
                            {details.summary.status.toUpperCase()}
                        </p>
                    </div>
                    <span className={`px-6 py-2 rounded-xl text-sm font-bold uppercase shadow-sm border ${details.summary.status === 'completed' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-red-50 border-red-200 text-red-700'
                        }`}>
                        {details.summary.status}
                    </span>
                </div>
            </div>

            {/* QUICK STATS STRIP */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white p-4 rounded-xl border shadow-sm">
                    <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest">Target Locations</p>
                    <p className="text-2xl font-black">{details.summary.total_locations}</p>
                </div>
                <div className="bg-white p-4 rounded-xl border shadow-sm">
                    <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest">Windows Active</p>
                    <p className="text-2xl font-black">{[...new Set(details.segments?.map((s: any) => s.window))].length || 0}</p>
                </div>
                <div className="bg-white p-4 rounded-xl border shadow-sm">
                    <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest">Total Results</p>
                    <p className="text-2xl font-black text-blue-600">
                        {details.segments?.reduce((acc: number, curr: any) => acc + (curr.count || 0), 0)}
                    </p>
                </div>
                <div className="bg-white p-4 rounded-xl border shadow-sm">
                    <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest">Data Source</p>
                    <p className="text-2xl font-black text-orange-600">TURO</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* LEFT COLUMN: DATA BREAKDOWN & CONFIG */}
                <div className="lg:col-span-1 space-y-8">
                    {/* CONFIG SUMMARY */}
                    <section>
                        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">⚙️ Job Configuration</h2>
                        <div className="bg-white border rounded-xl p-5 space-y-5 shadow-sm">
                            <div>
                                <p className="text-[10px] text-gray-400 font-bold uppercase mb-2">Locations</p>
                                <div className="flex flex-wrap gap-2">
                                    {[...new Set(details.segments?.map((s: any) => s.location))].map((l: any) => (
                                        <span key={l} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-xs font-medium border border-gray-200">{l}</span>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-400 font-bold uppercase mb-2">Booking Windows</p>
                                <div className="flex flex-wrap gap-2">
                                    {[...new Set(details.segments?.map((s: any) => s.window))].map((w: any) => (
                                        <span key={w} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-lg text-xs font-bold border border-blue-100 capitalize">
                                            {w.replace('_', ' ')}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* SEGMENT CARDS */}
                    <section>
                        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">📍 Performance by Segment</h2>
                        <div className="space-y-3">
                            {details.segments?.map((seg: any, i: number) => (
                                <div key={i} className="bg-white p-4 rounded-xl border shadow-sm flex justify-between items-center hover:border-orange-200 transition">
                                    <div>
                                        <p className="text-[10px] font-bold text-orange-600 uppercase tracking-tighter">{seg.location}</p>
                                        <p className="text-sm font-bold capitalize text-slate-800">{seg.window.replace('_', ' ')}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xl font-black text-slate-900">{seg.count}</p>
                                        <p className="text-[9px] text-gray-400 uppercase font-bold">Cars</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* RIGHT COLUMN: RAW EVENT LOGS */}
                <div className="lg:col-span-2">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">📑 Event Timeline Logs</h2>
                    <div className="bg-slate-900 rounded-2xl p-2 shadow-2xl border-b-8 border-slate-800">
                        <div className="bg-slate-900 rounded-xl p-6 h-[650px] overflow-y-auto font-mono text-xs custom-scrollbar">
                            {details.logs && details.logs.length > 0 ? (
                                <div className="space-y-3">
                                    {details.logs.map((log: any, index: number) => (
                                        <div key={index} className="flex gap-4 border-l border-slate-700 pl-4 py-1 hover:bg-slate-800/40 transition group">
                                            <span className="text-slate-500 whitespace-nowrap group-hover:text-slate-400">
                                                {new Date(log.time).toLocaleTimeString()}
                                            </span>
                                            <span className={`
                                                ${log.level === 'SUCCESS' ? 'text-emerald-400 font-bold' :
                                                    log.level === 'COOLDOWN' ? 'text-amber-400' :
                                                        log.level === 'ERROR' ? 'text-red-400' : 'text-slate-300'}
                                            `}>
                                                {log.msg}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-slate-600 italic text-center py-20">No internal logs captured for this session.</div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}