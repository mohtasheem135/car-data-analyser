import { useQuery } from '@tanstack/react-query';
import { carService } from '@/lib/services/carService';
import { CarFullProfile } from '@/lib/types/car';

export function useCarDetails(id: string) {
  return useQuery<CarFullProfile, Error>({
    queryKey: ['car', id],
    queryFn: () => carService.getCarDetails(id),
    enabled: Boolean(id),
  });
}
