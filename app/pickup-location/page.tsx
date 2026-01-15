"use client";

import { useState } from "react";
import { PickupLocation, PickupType } from "@/types/location";
import { CITIES } from "@/data/cities";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function PickupLocationPage() {
  const [location, setLocation] = useState<PickupLocation>({
    city: "",
    pickupType: "airport",
  });

  return (
    <main className="max-w-xl mx-auto py-10 px-4 space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Pickup Location</h1>
        <p className="text-muted-foreground">
          Select where the car will be picked up
        </p>
      </div>

      <div className="space-y-6">
        {/* City */}
        <div className="space-y-2">
          <label className="text-sm font-medium">City</label>
          <Select
            value={location.city}
            onValueChange={(value) =>
              setLocation({ ...location, city: value })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select city" />
            </SelectTrigger>
            <SelectContent>
              {CITIES.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Pickup Type */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Pickup Type</label>
          <Select
            value={location.pickupType}
            onValueChange={(value: PickupType) =>
              setLocation({ ...location, pickupType: value })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="airport">Airport</SelectItem>
              <SelectItem value="hotel">Hotel</SelectItem>
              <SelectItem value="other">Other</SelectItem>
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
