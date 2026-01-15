"use client";

import { useState } from "react";
import { WeekdayPricing } from "@/types/pricing";
import { WEEKDAYS } from "@/data/weekdays";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function WeekdayPricingPage() {
  const [pricing, setPricing] = useState<WeekdayPricing>({
    monday: 52,
    tuesday: 57,
    wednesday: 51,
    thursday: 65,
    friday: 68,
    saturday: 74,
    sunday: 77,
  });

  return (
    <main className="max-w-xl mx-auto py-10 px-4 space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Weekday Pricing</h1>
        <p className="text-muted-foreground">
          Set your base price for each day of the week
        </p>
      </div>

      <div className="space-y-4">
        {WEEKDAYS.map(({ key, label }) => (
          <div
            key={key}
            className="flex items-center justify-between gap-4"
          >
            <span className="font-medium">{label}</span>

            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">$</span>
              <Input
                type="number"
                className="w-32"
                value={pricing[key]}
                onChange={(e) =>
                  setPricing({
                    ...pricing,
                    [key]: Number(e.target.value),
                  })
                }
              />
            </div>
          </div>
        ))}
      </div>

      <Button className="w-full">
        Analyze Pricing
      </Button>
    </main>
  );
}
