"use client";

import { useState } from "react";
import { calculateSuggestedPrice } from "@/lib/pricingEngine";
import { WEEKDAYS } from "@/data/weekdays";
import { Button } from "@/components/ui/button";

export default function PricingInsightsPage() {
  const city = "Dubai";
  const pickupType = "airport";
  const carCategory = "economy";

  const pricing = {
    monday: 52,
    tuesday: 57,
    wednesday: 51,
    thursday: 65,
    friday: 68,
    saturday: 74,
    sunday: 77,
  };

  const [aiExplanations, setAiExplanations] = useState<
    Record<string, string>
  >({});
  const [loadingDay, setLoadingDay] = useState<string | null>(null);

  async function explain(day: string, data: any) {
    setLoadingDay(day);

    const res = await fetch("/api/explain-pricing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const json = await res.json();

    setAiExplanations((prev) => ({
      ...prev,
      [day]: json.explanation,
    }));

    setLoadingDay(null);
  }

  return (
    <main className="max-w-3xl mx-auto py-10 px-4 space-y-8">
      <h1 className="text-2xl font-bold">
        Pricing Insights & Suggestions
      </h1>

      <div className="space-y-4">
        {WEEKDAYS.map(({ key, label }) => {
          const result = calculateSuggestedPrice({
            weekday: key,
            basePrice: pricing[key],
            city,
            pickupType,
            carCategory,
          });

          return (
            <div
              key={key}
              className="border rounded-lg p-4 space-y-3"
            >
              <div className="flex justify-between items-center">
                <span className="font-medium">{label}</span>
                <span>
                  ${pricing[key]} →{" "}
                  <strong>${result.suggestedPrice}</strong>
                </span>
              </div>

              <ul className="text-sm text-muted-foreground list-disc pl-5">
                {result.reasons.map((reason, idx) => (
                  <li key={idx}>{reason}</li>
                ))}
              </ul>

              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  explain(key, {
                    weekday: label,
                    basePrice: pricing[key],
                    suggestedPrice: result.suggestedPrice,
                    reasons: result.reasons,
                  })
                }
                disabled={loadingDay === key}
              >
                {loadingDay === key
                  ? "Explaining..."
                  : "Explain with AI"}
              </Button>

              {aiExplanations[key] && (
                <p className="text-sm text-muted-foreground border-l-2 pl-3">
                  {aiExplanations[key]}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <Button className="w-full">
        Apply Suggested Pricing
      </Button>
    </main>
  );
}
