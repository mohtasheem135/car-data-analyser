import {
  JobDetailsResponse,
  ScraperHistoryResponse,
  ScraperJob,
  ScraperStatusResponse,
  StartScrapeRequest,
} from '@/lib/types/scraper';
import { endpoints } from '@/lib/api/endpoints';

export const scraperService = {
  fetchHistory: async (): Promise<ScraperJob[]> => {
    const res = await fetch(endpoints.scraper.history);
    if (!res.ok) throw new Error("Failed to fetch job history");

    const data: ScraperHistoryResponse = await res.json();
    return data.jobs; // ✅ normalize here
  },

  fetchJobDetails: async (id: string): Promise<JobDetailsResponse> => {
    const res = await fetch(`${endpoints.scraper.history}/${id}`);
    if (!res.ok) throw new Error("Failed to fetch job details");

    const data = await res.json();

    return {
      summary: data.summary,
      segments: data.segments ?? [],
      logs: data.logs ?? [],
    };
  },

  fetchCurrentStatus: async (): Promise<ScraperStatusResponse> => {
    const res = await fetch(endpoints.scraper.status);
    if (!res.ok) throw new Error("Failed to fetch system status");
    return res.json();
  },

  startScrape: async (
    payload: StartScrapeRequest
  ): Promise<{ job_id: number }> => {
    const res = await fetch(endpoints.scraper.run, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error("Server rejected scrape request");
    return res.json();
  },

  checkHealth: async (): Promise<boolean> => {
    try {
      const res = await fetch(endpoints.scraper.status, {
        method: "GET",
        signal: AbortSignal.timeout(3000),
      });
      return res.ok;
    } catch {
      return false;
    }
  },
};
