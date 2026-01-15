export interface ScraperJobSummary {
  id: number;
  status: 'running' | 'completed' | 'failed' | 'cooldown';
  total_locations: number;
  start_time: string;
  end_time: string | null;
}

export interface ScraperLog {
  msg: string;
  level: 'INFO' | 'SUCCESS' | 'COOLDOWN' | 'ERROR';
  time: string;
}

export interface ScraperSegment {
  location: string;
  window: string;
  count: number;
  status: string;
}

export interface JobDetailsResponse {
  summary: ScraperJobSummary;
  logs: ScraperLog[];
  segments: ScraperSegment[];
}

export interface ScraperWindow {
  label: string;
  daysOut: number;
  duration: number;
  active: boolean;
}

export interface ScraperStatusResponse {
  status: 'idle' | 'running' | 'cooldown' | 'completed' | 'failed';
  logs: ScraperLog[];
}

export interface StartScrapeRequest {
  locations: string[];
  windows: ScraperWindow[];
}