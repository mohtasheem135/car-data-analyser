import { CarSummary, CarFullProfile } from '@/lib/types/car';

const BASE_URL = "http://127.0.0.1:8000";

export const carService = {
  // Fetches from the Python FastAPI /cars endpoint
  getAllCars: async (): Promise<CarSummary[]> => {
    const res = await fetch(`${BASE_URL}/cars`);
    if (!res.ok) throw new Error("Failed to fetch car list from Python backend");
    return res.json();
  },

  // Fetches from the Python FastAPI /cars/{id} endpoint
  getCarDetails: async (id: string): Promise<CarFullProfile> => {
    const res = await fetch(`${BASE_URL}/cars/${id}`);
    if (!res.ok) throw new Error("Vehicle profile missing in Python database");
    return res.json();
  }
};