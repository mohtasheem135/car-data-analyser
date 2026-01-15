import { CarCategory } from "@/types/car";

type Range = {
  weekday: [number, number];
  weekend: [number, number];
};

export const COMPETITOR_RANGES: Partial<Record<CarCategory, Range>> = {
  economy: {
    weekday: [45, 65],
    weekend: [70, 95],
  },
  suv: {
    weekday: [65, 90],
    weekend: [95, 130],
  },
  luxury: {
    weekday: [120, 180],
    weekend: [180, 260],
  },
  // van intentionally omitted for demo
};
