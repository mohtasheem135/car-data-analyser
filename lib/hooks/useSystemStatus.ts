import { useState, useEffect } from 'react';
import { scraperService } from '@/lib/services/scraperService';

export function useSystemStatus() {
  const [isOnline, setIsOnline] = useState<boolean | null>(null); // null = checking

  useEffect(() => {
    const verifyStatus = async () => {
      const online = await scraperService.checkHealth();
      setIsOnline(online);
    };

    verifyStatus();
    // Optional: Check every 30 seconds
    const interval = setInterval(verifyStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  return isOnline;
}