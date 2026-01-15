import { useQuery } from '@tanstack/react-query';
import { scraperService } from '@/lib/services/scraperService';

export function useSystemStatus() {
  const query = useQuery({
    queryKey: ['system-health'],
    queryFn: scraperService.checkHealth,
    refetchInterval: 30000, // every 30s
    refetchOnWindowFocus: false,
    retry: false,
  });

  return query.data ?? null; // true | false | null
}
