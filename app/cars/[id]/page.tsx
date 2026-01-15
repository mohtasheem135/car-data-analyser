"use client";
import { useMemo } from 'react';
import { useParams } from 'next/navigation';
import { useCarDetails } from '@/lib/hooks/useCars';
import { groupHistoryIntoSessions, calculateCarInsights } from '@/lib/utils/analytics-utils';

import { AvailabilityMatrix } from '@/components/car-details/AvailabilityMatrix';
import { InsightCards } from '@/components/car-details/InsightCards';
import { PriceHistoryTable } from '@/components/car-details/PriceHistoryTable';

export default function CarDetailPage() {
    const { id } = useParams();
    const { data, loading } = useCarDetails(id as string);

    const analytics = useMemo(() => {
        if (!data?.history) return null;
        const formattedHistory = data.history.map((snapshot: any) => ({
            ...snapshot,
            // Convert string job_id to number, or use null if it's not a valid number
            job_id: snapshot.job_id ? Number(snapshot.job_id) : null
        }));

        const { grouped, sortedKeys } = groupHistoryIntoSessions(formattedHistory);
        return {
            grouped,
            sortedKeys,
            insights: calculateCarInsights(grouped, sortedKeys)
        };
    }, [data]);

    if (loading) return <div className="p-20 text-center font-black animate-pulse">LOADING ENGINE...</div>;

    return (
        <div className="p-8 max-w-6xl mx-auto text-black min-h-screen bg-white">
            <header className="mb-10">
                <h1 className="text-5xl font-black tracking-tight">{data?.details?.make} {data?.details?.model}</h1>
            </header>

            <InsightCards insights={analytics?.insights} />

            <AvailabilityMatrix
                sortedGroupKeys={analytics?.sortedKeys}
                groupedScans={analytics?.grouped}
            />

            <PriceHistoryTable history={data?.history ?? []} />
        </div>
    );
}