import { useState, useEffect, useRef } from 'react';
import { scraperService } from '@/lib/services/scraperService';
import { ScraperLog, ScraperWindow } from '@/lib/types/scraper';

export function useScraperControl() {
  const [logs, setLogs] = useState<ScraperLog[]>([]);
  const [jobStatus, setJobStatus] = useState<string>("idle");
  const [loading, setLoading] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);

  // Polling logic
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (loading || jobStatus === "running" || jobStatus === "cooldown") {
      interval = setInterval(async () => {
        try {
          const data = await scraperService.fetchCurrentStatus();
          setLogs(data.logs || []);
          setJobStatus(data.status);

          if (data.status === 'completed' || data.status === 'failed') {
            setLoading(false);
            clearInterval(interval);
          }
        } catch (err) {
          console.error("Polling error:", err);
        }
      }, 3000);
    }

    return () => clearInterval(interval);
  }, [loading, jobStatus]);

  // Command to start scrape
  const startScrape = async (locations: string[], windows: ScraperWindow[]) => {
    setLoading(true);
    setLogs([]); 
    try {
      await scraperService.startScrape({
        locations,
        windows: windows.filter(w => w.active)
      });
      setJobStatus("running");
    } catch (e) {
      setLoading(false);
      throw e;
    }
  };

  // Helper to scroll logs
  const scrollToBottom = () => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [logs]);

  return { logs, jobStatus, loading, startScrape, logEndRef };
}