import { useQuery } from '@tanstack/react-query';
import { scraperService } from '@/lib/services/scraperService';
import { ScraperJobSummary } from '@/lib/types/scraper';

export function useScraperHistory() {
  return useQuery<ScraperJobSummary[], Error>({
    queryKey: ['scraper-history'],
    queryFn: scraperService.fetchHistory,
    refetchOnWindowFocus: false,
  });
}
