import { CarSummary, CarFullProfile } from '@/lib/types/car';
import { endpoints } from '@/lib/api/endpoints';

export const carService = {
  // Paginated car list (ready for filters)
  getCars: async (params?: {
    page?: number;
    limit?: number;
    make?: string;
    city?: string;
    minRating?: number;
  }): Promise<{ data: CarSummary[]; meta: any }> => {
    const query = new URLSearchParams();

    if (params?.page) query.set("page", String(params.page));
    if (params?.limit) query.set("limit", String(params.limit));
    if (params?.make) query.set("make", params.make);
    if (params?.city) query.set("city", params.city);
    if (params?.minRating) query.set("min_rating", String(params.minRating));

    const res = await fetch(`${endpoints.cars.list}?${query.toString()}`);
    if (!res.ok) throw new Error("Failed to fetch car list");
    return res.json();
  },

  getCarDetails: async (id: string): Promise<CarFullProfile> => {
    const res = await fetch(endpoints.cars.details(id));
    if (!res.ok) throw new Error("Vehicle profile not found");
    return res.json();
  },

  getFilters: async () => {
    const res = await fetch(endpoints.cars.filters);
    if (!res.ok) throw new Error("Failed to fetch car filters");
    return res.json();
  },
};
