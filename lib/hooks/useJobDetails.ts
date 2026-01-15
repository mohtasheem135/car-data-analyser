import { useQuery } from '@tanstack/react-query';
import { scraperService } from '@/lib/services/scraperService';
import { JobDetailsResponse } from '@/lib/types/scraper';

export function useJobDetails(id: string) {
  return useQuery<JobDetailsResponse, Error>({
    queryKey: ['job-details', id],
    queryFn: () => scraperService.fetchJobDetails(id),
    enabled: Boolean(id),
    refetchOnWindowFocus: false,
  });
}
