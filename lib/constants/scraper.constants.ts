// scraper.constants.ts
export const SCRAPER_QUERY_KEYS = {
  status: ['scraper', 'status'] as const,
};

export enum ScraperJobStatus {
  IDLE = 'idle',
  RUNNING = 'running',
  COMPLETED = 'completed',
  FAILED = 'failed',
}
