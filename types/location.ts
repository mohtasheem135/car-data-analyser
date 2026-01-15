export type PickupType =
  | "airport"
  | "hotel"
  | "other";

export interface PickupLocation {
  city: string;
  pickupType: PickupType;
}
