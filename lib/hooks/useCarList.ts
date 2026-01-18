import { useQuery } from '@tanstack/react-query';
import { carService } from '@/lib/services/carService';
import { CarSummary } from '@/lib/types/car';

interface UseCarListParams {
  page: number;
  limit: number;
  filters?: {
    make?: string;
    city?: string;
    minRating?: number;
  };
}

export function useCarList({ page, limit, filters }: UseCarListParams) {
  return useQuery({
    queryKey: ['cars', page, limit, filters?.make, filters?.city, filters?.minRating],
    queryFn: () =>
      carService.getCars({
        page,
        limit,
        make: filters?.make,
        city: filters?.city,
        minRating: filters?.minRating,
      }),
    placeholderData: (prev) => prev, // Keep previous data during loading
    staleTime: 30000, // 30 seconds
  });
}
