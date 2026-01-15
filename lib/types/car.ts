export interface CarSummary {
  vehicle_id: string;
  make: string;
  model: string;
  year: number;
  city: string;
  avg_daily_price: number;
  rating: number | null;
  completed_trips: number;
  scraped_at: string;
  history_count: number; // Add this
}

export interface CarDetails {
  vehicle_id: string;
  make: string;
  model: string;
  year: number;
  city: string;
  job_id: number | null;
  // ... any other fields from your 'cars' table
}

export interface PriceSnapshot {
  id: number;
  vehicle_id: string;
  avg_daily_price: number;
  rating: number;
  completed_trips: number;
  scraped_at: string;
  job_id: number | null;
}

export interface CarFullProfile {
  details: CarDetails;
  history: PriceSnapshot[];
}

export interface PriceSnapshot {
  id: number;
  vehicle_id: string;
  avg_daily_price: number;
  scraped_at: string;
  search_location: string;
  start_date: string;
  end_date: string;
  search_label: string;
}

export interface CarDetails {
  vehicle_id: string;
  make: string;
  model: string;
  year: number;
  city: string;
  source: string;
  last_updated: string;
}

export interface CarFullProfile {
  details: CarDetails;
  history: PriceSnapshot[];
}

export interface CarFilters {
  make?: string;
  city?: string;
  minRating?: number;
}
