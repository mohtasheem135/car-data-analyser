import { TARGET_LABELS } from "../constants/common";

export interface PriceSnapshot {
  id: number;
  avg_daily_price: number;
  scraped_at: string;
  search_label: string;
  search_location: string;
  job_id?: number | null;
  start_date: string;
  end_date: string;
}

/**
 * Groups raw history into logical "Scan Sessions" using Job ID or Time Fallback
 */
export function groupHistoryIntoSessions(history: PriceSnapshot[]) {
  const SESSION_THRESHOLD = 2 * 60 * 1000;

  const grouped = history.reduce((acc, item) => {
    const groupKey = item.job_id
      ? `job-${item.job_id}`
      : `time-${Math.floor(new Date(item.scraped_at).getTime() / SESSION_THRESHOLD)}`;

    if (!acc[groupKey]) acc[groupKey] = [];
    acc[groupKey].push(item);
    return acc;
  }, {} as Record<string, PriceSnapshot[]>);

  const sortedKeys = Object.keys(grouped).sort((a, b) => {
    const timeA = Math.max(...grouped[a].map(s => new Date(s.scraped_at).getTime()));
    const timeB = Math.max(...grouped[b].map(s => new Date(s.scraped_at).getTime()));
    return timeB - timeA;
  });

  return { grouped, sortedKeys };
}

/**
 * Calculates Market Intelligence Metrics
 */
export function calculateCarInsights(grouped: Record<string, PriceSnapshot[]>, sortedKeys: string[]) {
  if (sortedKeys.length === 0) return null;

  // 1. UTILIZATION RATE (What % of attempted windows was the car available?)
  // We look at the last 10 sessions to see if the car was found in all 3 target labels
  const recentKeys = sortedKeys.slice(0, 10);
  let totalPossibleSlots = recentKeys.length * TARGET_LABELS.length;
  let actualFoundSlots = 0;

  recentKeys.forEach(key => {
    actualFoundSlots += grouped[key].length;
  });

  // Utilization is the inverse of availability in this context
  // If it's found 100% of the time, utilization is actually 0% (never booked)
  // Let's define "Estimated Occupancy"
  const occupancyRate = ((totalPossibleSlots - actualFoundSlots) / totalPossibleSlots) * 100;

  // 2. PRICE ELASTICITY (Current session: Last Minute vs Planner)
  const latestSession = grouped[sortedKeys[0]];
  const lastMinute = latestSession.find(s => s.search_label === 'last_minute')?.avg_daily_price;
  const planner = latestSession.find(s => s.search_label === 'planner')?.avg_daily_price;
  
  const priceElasticity = lastMinute && planner 
    ? ((lastMinute - planner) / planner) * 100 
    : 0;

  // 3. PRICE VOLATILITY (How much does price swing across all history?)
  const allPrices = Object.values(grouped).flat().map(s => s.avg_daily_price);
  const maxPrice = Math.max(...allPrices);
  const minPrice = Math.min(...allPrices);
  const volatility = allPrices.length > 0 ? ((maxPrice - minPrice) / minPrice) * 100 : 0;

  return {
    occupancyRate: Math.max(0, occupancyRate), // Ensure not negative
    priceElasticity,
    volatility,
    isHighDemand: occupancyRate > 50,
    isDiscounted: priceElasticity < -10
  };
}

export function calculateMarketPosition(carPrice: number, marketAvg: number) {
  const diff = carPrice - marketAvg;
  const percent = (diff / marketAvg) * 100;
  return {
    isOverpriced: percent > 5,
    isDeal: percent < -5,
    percent: Math.abs(percent).toFixed(0),
    diff: Math.abs(diff).toFixed(0)
  };
}