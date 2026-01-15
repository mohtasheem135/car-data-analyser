import { useMutation, useQuery } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import { scraperService } from '@/lib/services/scraperService';
import { ScraperWindow, ScraperStatusResponse } from '@/lib/types/scraper';

export function useScraperControl() {
  const logEndRef = useRef<HTMLDivElement>(null);

  // 🔁 Poll scraper status
  const statusQuery = useQuery<ScraperStatusResponse, Error>({
    queryKey: ['scraper-status'],
    queryFn: scraperService.fetchCurrentStatus,
    refetchInterval: (query) => {
      const data = query.state.data;
      return data?.status === 'running' ? 3000 : false;
    },
    refetchOnWindowFocus: false,
  });

  // ▶️ Start scrape
  const startScrapeMutation = useMutation({
    mutationFn: scraperService.startScrape,
    onSuccess: () => {
      statusQuery.refetch(); // kickstart polling
    },
  });

  // Auto-scroll logs
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [statusQuery.data?.logs]);

  return {
    logs: statusQuery.data?.logs ?? [],
    jobStatus: statusQuery.data?.status ?? 'idle',
    loading:
      statusQuery.isLoading || startScrapeMutation.isPending,
    startScrape: (locations: string[], windows: ScraperWindow[]) =>
      startScrapeMutation.mutate({
        locations,
        windows: windows.filter(w => w.active),
      }),
    logEndRef,
  };
}
