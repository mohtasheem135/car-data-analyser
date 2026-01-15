"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";
import {
  groupHistoryIntoSessions,
  calculateCarInsights,
} from "@/lib/utils/analytics-utils";

import { AvailabilityMatrix } from "@/components/car-details/AvailabilityMatrix";
import { InsightCards } from "@/components/car-details/InsightCards";
import { PriceHistoryTable } from "@/components/car-details/PriceHistoryTable";
import { PriceSnapshot } from "@/lib/types/car";
import { useCarDetails } from "@/lib/hooks/useCarDetails";

export default function CarDetailPage() {
  const params = useParams();
  const vehicleId =
    typeof params.id === "string" ? params.id : undefined;

  const { data, isLoading, error } = useCarDetails(vehicleId ?? "");

  const analytics = useMemo(() => {
    if (!data?.history || data.history.length === 0) return null;

    // Ensure job_id is number | null (backend-safe, frontend-safe)
    const formattedHistory: PriceSnapshot[] = data.history.map(
      (snapshot) => ({
        ...snapshot,
        job_id:
          snapshot.job_id !== null
            ? Number(snapshot.job_id)
            : null,
      })
    );

    const { grouped, sortedKeys } =
      groupHistoryIntoSessions(formattedHistory);

    return {
      grouped,
      sortedKeys,
      insights: calculateCarInsights(grouped, sortedKeys),
    };
  }, [data]);

  if (isLoading) {
    return (
      <div className="p-20 text-center font-black animate-pulse">
        LOADING ENGINE…
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-20 text-center font-black text-red-600">
        ERROR: {error.message}
      </div>
    );
  }

  if (!data) {
    return (
      <div className="p-20 text-center font-black text-slate-400">
        Vehicle not found
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto text-black min-h-screen bg-white">
      {/* HEADER */}
      <header className="mb-10">
        <h1 className="text-5xl font-black tracking-tight">
          {data.details.make} {data.details.model}
        </h1>
        <p className="text-sm text-slate-500 font-medium">
          {data.details.year} • {data.details.city}
        </p>
      </header>

      {/* INSIGHTS */}
      {analytics?.insights && (
        <InsightCards insights={analytics.insights} />
      )}

      {/* AVAILABILITY */}
      {analytics && (
        <AvailabilityMatrix
          sortedGroupKeys={analytics.sortedKeys}
          groupedScans={analytics.grouped}
        />
      )}

      {/* HISTORY TABLE */}
      <PriceHistoryTable history={data.history} />
    </div>
  );
}
