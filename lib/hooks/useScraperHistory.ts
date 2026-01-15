import { useState, useEffect } from 'react';
import { scraperService } from '@/lib/services/scraperService';
import { ScraperJobSummary } from '@/lib/types/scraper';

export function useScraperHistory() {
  const [history, setHistory] = useState<ScraperJobSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadHistory = async () => {
    try {
      setLoading(true);
      const data = await scraperService.fetchHistory();
      setHistory(data);
      setError(null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  return { history, loading, error, refresh: loadHistory };
}