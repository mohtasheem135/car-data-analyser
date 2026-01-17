"use client";

import { useParams } from "next/navigation";
import { useJobDetails } from "@/lib/hooks/useJobDetails";

import { JobHeader } from "./components/JobHeader";
import { JobStats } from "./components/JobStats";
import { JobConfig } from "./components/JobConfig";
import { SegmentList } from "./components/SegmentList";
import { EventLogs } from "./components/EventLogs";

export default function JobDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const { details, isLoading, error } = useJobDetails(id);

  if (isLoading) {
    return (
      <div className="p-10 text-center font-mono animate-pulse">
        📡 Fetching Audit Logs...
      </div>
    );
  }

  if (error || !details) {
    return (
      <div className="p-10 text-center text-red-500">
        ❌ Error loading job details
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen bg-gray-50 text-black">
      <JobHeader summary={details.summary} />

      <JobStats
        summary={details.summary}
        segments={details.segments}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-8">
          <JobConfig segments={details.segments} />
          <SegmentList segments={details.segments} />
        </div>

        <div className="lg:col-span-2">
          <EventLogs logs={details.logs} />
        </div>
      </div>
    </div>
  );
}
