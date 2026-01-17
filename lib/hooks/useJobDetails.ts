import { useQuery } from "@tanstack/react-query";
import { scraperService } from "@/lib/services/scraperService";
import { JobDetailsResponse } from "@/lib/types/scraper";

const JOB_DETAILS_KEY = (id: string) =>
  ["job-details", id] as const;

export function useJobDetails(id?: string) {
  const query = useQuery<JobDetailsResponse, Error>({
    queryKey: id ? JOB_DETAILS_KEY(id) : [],
    queryFn: () => scraperService.fetchJobDetails(id!),
    enabled: Boolean(id),
    refetchOnWindowFocus: false,
  });

  return {
    details: query.data ?? null,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}
