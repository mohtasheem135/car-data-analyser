import { useState, useEffect } from 'react';
import { scraperService } from '@/lib/services/scraperService';
import { JobDetailsResponse } from '@/lib/types/scraper';

export function useJobDetails(id: string) {
  const [data, setData] = useState<JobDetailsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const load = async () => {
      try {
        setLoading(true);
        const result = await scraperService.fetchJobDetails(id);
        setData(result);
        setError(null);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  return { data, loading, error };
}