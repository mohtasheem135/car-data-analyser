import { useQuery } from "@tanstack/react-query";
import { scraperService } from "@/lib/services/scraperService";
import { ScraperJob } from "@/lib/types/scraper";

const SCRAPER_HISTORY_KEY = ["scraper", "history"] as const;

export function useScraperHistory() {
  const query = useQuery<ScraperJob[], Error>({
    queryKey: SCRAPER_HISTORY_KEY,
    queryFn: scraperService.fetchHistory,
    refetchOnWindowFocus: false,
    staleTime: 30_000,
  });

  return {
    history: query.data ?? [],
    isLoading: query.isLoading,
    isRefreshing: query.isFetching,
    error: query.error,
    refresh: query.refetch,
  };
}
