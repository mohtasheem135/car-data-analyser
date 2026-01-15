"use client";

import { useState } from "react";
import { CarDetails, CarCategory } from "@/types/car";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function CarDetailsPage() {
  const [carDetails, setCarDetails] = useState<CarDetails>({
    make: "",
    model: "",
    year: new Date().getFullYear(),
    category: "economy",
  });

  return (
    <main className="max-w-xl mx-auto py-10 px-4 space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Car Details</h1>
        <p className="text-muted-foreground">
          Enter basic information about the car
        </p>
      </div>

      <div className="space-y-6">
        {/* Make */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Make</label>
          <Input
            placeholder="e.g. Toyota"
            value={carDetails.make}
            onChange={(e) =>
              setCarDetails({ ...carDetails, make: e.target.value })
            }
          />
        </div>

        {/* Model */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Model</label>
          <Input
            placeholder="e.g. Corolla"
            value={carDetails.model}
            onChange={(e) =>
              setCarDetails({ ...carDetails, model: e.target.value })
            }
          />
        </div>

        {/* Year */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Year</label>
          <Input
            type="number"
            value={carDetails.year}
            onChange={(e) =>
              setCarDetails({
                ...carDetails,
                year: Number(e.target.value),
              })
            }
          />
        </div>

        {/* Category */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Car Category</label>
          <Select
            value={carDetails.category}
            onValueChange={(value: CarCategory) =>
              setCarDetails({ ...carDetails, category: value })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="economy">Economy</SelectItem>
              <SelectItem value="suv">SUV</SelectItem>
              <SelectItem value="luxury">Luxury</SelectItem>
              <SelectItem value="van">Van</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button className="w-full">
        Continue
      </Button>
    </main>
  );
}
