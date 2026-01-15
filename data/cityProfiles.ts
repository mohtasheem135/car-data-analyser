export type CityProfile = {
  type: "tourist" | "business" | "mixed";
  weekdayDemand: number;
  weekendDemand: number;
};

export const CITY_PROFILES: Record<string, CityProfile> = {
  Dubai: {
    type: "tourist",
    weekdayDemand: 2,
    weekendDemand: 4,
  },
  London: {
    type: "mixed",
    weekdayDemand: 3,
    weekendDemand: 3,
  },
  Frankfurt: {
    type: "business",
    weekdayDemand: 4,
    weekendDemand: 1,
  },
};
