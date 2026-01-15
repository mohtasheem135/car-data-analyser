import { useState, useEffect } from 'react';
import { carService } from '@/lib/services/carService';
import { CarSummary, CarFullProfile } from '@/lib/types/car';

// Hook for the Table/List view
export function useCarList() {
  const [cars, setCars] = useState<CarSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    carService.getAllCars()
      .then(setCars)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { cars, loading, error };
}

// Hook for the individual Detail view
export function useCarDetails(id: string) {
  const [data, setData] = useState<CarFullProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    carService.getCarDetails(id)
      .then(setData)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  return { data, loading, error };
}