import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useRef } from 'react';
import { scraperService } from '@/lib/services/scraperService';
import { ScraperWindow, ScraperStatusResponse } from '@/lib/types/scraper';
import {
  SCRAPER_QUERY_KEYS,
  ScraperJobStatus,
} from '@/lib/constants/scraper.constants';

export function useScraperControl() {
  const queryClient = useQueryClient();
  const logEndRef = useRef<HTMLDivElement>(null);

  /* ----------------------------- STATUS QUERY ----------------------------- */
  const statusQuery = useQuery<ScraperStatusResponse>({
    queryKey: SCRAPER_QUERY_KEYS.status,
    queryFn: scraperService.fetchCurrentStatus,
    refetchInterval: ({ state }) =>
      state.data?.status === ScraperJobStatus.RUNNING ? 3000 : false,
    refetchOnWindowFocus: false,
  });

  /* ----------------------------- START SCRAPE ----------------------------- */
  const startScrapeMutation = useMutation({
    mutationFn: scraperService.startScrape,
    onSuccess: () => {
      // Invalidate instead of manual refetch (best practice)
      queryClient.invalidateQueries({
        queryKey: SCRAPER_QUERY_KEYS.status,
      });
    },
  });

  /* ----------------------------- AUTO SCROLL ------------------------------ */
  useEffect(() => {
    if (!statusQuery.data?.logs?.length) return;
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [statusQuery.data?.logs]);

  /* ----------------------------- DERIVED STATE ----------------------------- */
  const state = useMemo(() => {
    return {
      logs: statusQuery.data?.logs ?? [],
      status: statusQuery.data?.status ?? ScraperJobStatus.IDLE,
      isRunning: statusQuery.data?.status === ScraperJobStatus.RUNNING,
      isLoading:
        statusQuery.isLoading || startScrapeMutation.isPending,
      error: statusQuery.error || startScrapeMutation.error,
    };
  }, [
    statusQuery.data,
    statusQuery.isLoading,
    statusQuery.error,
    startScrapeMutation.isPending,
    startScrapeMutation.error,
  ]);

  /* ----------------------------- ACTIONS ---------------------------------- */
  const startScrape = (locations: string[], windows: ScraperWindow[]) => {
    startScrapeMutation.mutate({
      locations,
      windows: windows.filter(w => w.active),
    });
  };

  return {
    ...state,
    startScrape,
    logEndRef,
    refetchStatus: statusQuery.refetch,
  };
}
