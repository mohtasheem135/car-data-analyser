import { Weekday } from "@/types/pricing";
import { CITY_PROFILES } from "@/data/cityProfiles";
import { AIRPORT_DEMAND } from "@/data/airportDemand";
import { EVENTS } from "@/data/events";
import { COMPETITOR_RANGES } from "@/data/competitorRanges";

type PricingInput = {
  weekday: Weekday;
  basePrice: number;
  city: string;
  pickupType: "airport" | "hotel" | "other";
  carCategory: "economy" | "suv" | "luxury" | "van";
};

export function calculateSuggestedPrice(input: PricingInput) {
  let score = 0;
  const reasons: string[] = [];

  const isWeekend =
    input.weekday === "friday" ||
    input.weekday === "saturday" ||
    input.weekday === "sunday";

  // City demand
  const cityProfile = CITY_PROFILES[input.city];
  if (cityProfile) {
    score += isWeekend
      ? cityProfile.weekendDemand
      : cityProfile.weekdayDemand;
    reasons.push(
      `${cityProfile.type} city ${
        isWeekend ? "weekend" : "weekday"
      } demand`
    );
  }

  // Airport demand
  if (input.pickupType === "airport") {
    score += AIRPORT_DEMAND[input.weekday];
    reasons.push("High airport pickup demand");
  }

  // Event demand
  const event = EVENTS.find(
    (e) =>
      e.city === input.city && e.weekday === input.weekday
  );
  if (event) {
    score += event.impact;
    reasons.push("Major local event");
  }

  // Convert score → adjustment
  let adjustment = 0;
  if (score <= 2) adjustment = -0.05;
  else if (score <= 4) adjustment = 0.05;
  else if (score <= 6) adjustment = 0.12;
  else adjustment = 0.2;

  let suggested = Math.round(
    input.basePrice * (1 + adjustment)
  );

  // Clamp against competitor range
  const range = COMPETITOR_RANGES[input.carCategory];
  if (range) {
    const [min, max] = isWeekend
      ? range.weekend
      : range.weekday;

    suggested = Math.min(Math.max(suggested, min), max);
    reasons.push("Aligned with market pricing");
  }

  return {
    suggestedPrice: suggested,
    reasons,
  };
}
