import { ScraperJobSummary, JobDetailsResponse, ScraperStatusResponse, StartScrapeRequest } from '@/lib/types/scraper';

const API_BASE = "http://127.0.0.1:8000";

export const scraperService = {
    // Get all jobs for the history list
    fetchHistory: async (): Promise<ScraperJobSummary[]> => {
        const res = await fetch(`${API_BASE}/scraper/history`);
        if (!res.ok) throw new Error("Failed to fetch history");
        return res.json();
    },

    // Get specific details for one job
    fetchJobDetails: async (id: string): Promise<JobDetailsResponse> => {
        const res = await fetch(`${API_BASE}/scraper/history/${id}`);
        if (!res.ok) throw new Error(`Job #${id} not found`);
        return res.json();
    },

    // GET the current live status and logs
    fetchCurrentStatus: async (): Promise<ScraperStatusResponse> => {
        const res = await fetch(`${API_BASE}/scraper/status`);
        if (!res.ok) throw new Error("Failed to fetch system status");
        return res.json();
    },

    // POST to start a new job
    startScrape: async (payload: StartScrapeRequest): Promise<{ job_id: number }> => {
        const res = await fetch(`${API_BASE}/run-scrape`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Server rejected scrape request");
        return res.json();
    },
    
    checkHealth: async (): Promise<boolean> => {
    try {
      // You can use your existing status endpoint or a dedicated /health endpoint
      const res = await fetch(`${API_BASE}/scraper/status`, { 
        method: 'GET',
        signal: AbortSignal.timeout(3000) // Don't wait longer than 3s
      });
      return res.ok;
    } catch {
      return false;
    }
  }
};