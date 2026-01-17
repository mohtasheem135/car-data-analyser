"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { ScraperWindow } from "@/lib/types/scraper";
import { useScraperControl } from "@/lib/hooks/useScraperControl";

import { ScraperHeader } from "./components/ScraperHeader";
import { LocationsPanel } from "./components/LocationsPanel";
import { WindowsPanel } from "./components/WindowsPanel";
import { LogsTerminal } from "./components/LogsTerminal";
import { StartScrapeButton } from "./components/StartScrapeButton";

export default function ScraperControlPage() {
  const [locations, setLocations] = useState<string[]>(["DFW Airport"]);
  const [windows, setWindows] = useState<ScraperWindow[]>([
    { label: "last_minute", daysOut: 1, duration: 2, active: true },
    { label: "weekend", daysOut: 5, duration: 3, active: true },
    { label: "planner", daysOut: 30, duration: 7, active: true },
  ]);

  const {
    logs,
    status,
    isLoading,
    startScrape,
    logEndRef,
  } = useScraperControl();

  const handleStartScrape = useCallback(() => {
    startScrape(locations, windows);
  }, [locations, windows, startScrape]);

  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen bg-gray-50 text-black">
      <ScraperHeader />
      <div className="flex gap-8">
        <div className="flex-1 space-y-8">
          <LocationsPanel
            locations={locations}
            onChange={setLocations}
          />

          <WindowsPanel
            windows={windows}
            onChange={setWindows}
          />
        </div>
        <div className="flex-1 flex flex-col justify-between">
          <LogsTerminal logs={logs} logEndRef={logEndRef} />

          <StartScrapeButton
            isLoading={isLoading}
            locationsCount={locations.length}
            onClick={handleStartScrape}
          />
        </div>

      </div>

    </div>
  );
}
