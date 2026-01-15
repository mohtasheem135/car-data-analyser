export type CarCategory =
  | "economy"
  | "suv"
  | "luxury"
  | "van";

export interface CarDetails {
  make: string;
  model: string;
  year: number;
  category: CarCategory;
}
