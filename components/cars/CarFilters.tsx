"use client";

import { useCarFilters } from "@/lib/hooks/useCarFilters";
import { memo } from "react";

export interface CarListFilters {
  make?: string;
  city?: string;
  minRating?: number;
}

interface Props {
  value: CarListFilters;
  onChange: (filters: CarListFilters) => void;
}

export const CarFilters = memo(function CarFilters({ value, onChange }: Props) {
  const { data, isLoading } = useCarFilters();

  if (isLoading || !data) {
    return (
      <div className="text-sm text-slate-400">Loading filters…</div>
    );
  }

  return (
    <div className="flex flex-wrap gap-4 items-end bg-white p-4 rounded-2xl border border-slate-200">
      <div className="flex flex-col gap-1">
        <label className="text-xs font-bold uppercase text-slate-500">
          Make
        </label>
        <select
          value={value.make ?? ""}
          onChange={(e) =>
            onChange({ ...value, make: e.target.value || undefined })
          }
          className="border rounded-lg px-3 py-2 text-sm min-w-[150px]"
        >
          <option value="">All Makes</option>
          {data.makes.map((make: string) => (
            <option key={make} value={make}>
              {make}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-bold uppercase text-slate-500">
          City
        </label>
        <select
          value={value.city ?? ""}
          onChange={(e) =>
            onChange({ ...value, city: e.target.value || undefined })
          }
          className="border rounded-lg px-3 py-2 text-sm min-w-[150px]"
        >
          <option value="">All Cities</option>
          {data.cities.map((city: string) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-bold uppercase text-slate-500">
          Min Rating
        </label>
        <select
          value={value.minRating ?? ""}
          onChange={(e) =>
            onChange({
              ...value,
              minRating: e.target.value ? Number(e.target.value) : undefined,
            })
          }
          className="border rounded-lg px-3 py-2 text-sm min-w-[150px]"
        >
          <option value="">Any Rating</option>
          {[4, 4.5, 4.8].map((r) => (
            <option key={r} value={r}>
              {r}+ Stars
            </option>
          ))}
        </select>
      </div>
    </div>
  );
});
