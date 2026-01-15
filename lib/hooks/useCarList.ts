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
  return useQuery<
    { data: CarSummary[]; meta: { page: number; limit: number; total: number } },
    Error
  >({
    queryKey: [
  'cars',
  page,
  limit,
  filters?.make ?? '',
  filters?.city ?? '',
  filters?.minRating ?? '',
],

    queryFn: () =>
      carService.getCars({
        page,
        limit,
        make: filters?.make,
        city: filters?.city,
        minRating: filters?.minRating,
      }),
       structuralSharing: false,
  });
}
