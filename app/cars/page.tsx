"use client";
import { useCarList } from '@/lib/hooks/useCars';
import { formatDateTime } from '@/lib/utils/time-utils';
import Link from 'next/link';

export default function CarListPage() {
    const { cars, loading, error } = useCarList();

    if (loading) return <p className="p-10 text-center font-medium">Synchronizing Inventory...</p>;
    if (error) return <p className="p-10 text-center text-red-500">Error: {error}</p>;

    return (
        <div className="p-8 mx-auto max-w-[1400px]">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-black tracking-tight text-slate-900">Market Inventory</h1>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-full">
                    {cars.length} Unique Vehicles
                </span>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50 border-b border-slate-200 text-[10px] font-black uppercase text-slate-500 tracking-widest">
                        <tr>
                            <th className="p-4">Vehicle</th>
                            <th className="p-4">Location</th>
                            <th className="p-4">Latest Price</th>
                            <th className="p-4">Data Points</th> {/* Changed Column */}
                            <th className="p-4">Last Sync</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {cars.map((car) => (
                            <tr key={car.vehicle_id} className="hover:bg-blue-50/50 transition-colors group">
                                <td className="p-4">
                                    <div className="flex flex-col">
                                        <span className="font-bold text-slate-900">{car.year} {car.make} {car.model}</span>
                                        <span className="text-[10px] font-mono text-slate-400 uppercase">ID: {car.vehicle_id}</span>
                                    </div>
                                </td>
                                <td className="p-4 text-sm text-slate-600 font-medium">{car.city}</td>
                                <td className="p-4">
                                    <div className="flex flex-col">
                                        <span className="font-black text-blue-600">${car.avg_daily_price}</span>
                                        <span className="text-[10px] text-slate-400">per day</span>
                                    </div>
                                </td>

                                {/* DISPLAY HISTORY COUNT HERE */}
                                <td className="p-4">
                                    <span className={`inline-flex items-center justify-center px-2.5 py-1 rounded-lg text-xs font-black border ${car.history_count > 1
                                            ? 'bg-indigo-50 text-indigo-700 border-indigo-100'
                                            : 'bg-slate-50 text-slate-400 border-slate-100'
                                        }`}>
                                        {car.history_count} {car.history_count === 1 ? 'Record' : 'Records'}
                                    </span>
                                </td>

                                <td className="p-4 text-xs text-slate-500 font-medium">
                                    {formatDateTime(car.scraped_at)}
                                </td>
                                <td className="p-4 text-right">
                                    <Link
                                        href={`/cars/${car.vehicle_id}`}
                                        className="inline-flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-xs font-black text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all shadow-sm"
                                    >
                                        ANALYZE
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}