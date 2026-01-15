"use client";

import { useEffect, useState } from "react";
import { useCarFilters } from "@/lib/hooks/useCarFilters";

export interface CarListFilters {
  make?: string;
  city?: string;
  minRating?: number;
}

interface Props {
  value: CarListFilters;
  onChange: (filters: CarListFilters) => void;
}

export function CarFilters({ value, onChange }: Props) {
  const { data, isLoading } = useCarFilters();
  const [local, setLocal] = useState<CarListFilters>(value);

  // 🔑 Sync URL → local UI state
  useEffect(() => {
    setLocal(value);
  }, [value]);

  // Push changes up
  useEffect(() => {
    onChange(local);
  }, [local, onChange]);

  if (isLoading || !data) {
    return (
      <div className="text-sm text-slate-400">
        Loading filters…
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-4 items-end bg-white p-4 rounded-2xl border border-slate-200 mb-6">
      {/* MAKE */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-bold uppercase text-slate-500">
          Make
        </label>
        <select
          value={local.make ?? ""}
          onChange={(e) =>
            setLocal({ ...local, make: e.target.value || undefined })
          }
          className="border rounded-lg px-3 py-2 text-sm"
        >
          <option value="">All</option>
          {data.makes.map((make: string) => (
            <option key={make} value={make}>
              {make}
            </option>
          ))}
        </select>
      </div>

      {/* CITY */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-bold uppercase text-slate-500">
          City
        </label>
        <select
          value={local.city ?? ""}
          onChange={(e) =>
            setLocal({ ...local, city: e.target.value || undefined })
          }
          className="border rounded-lg px-3 py-2 text-sm"
        >
          <option value="">All</option>
          {data.cities.map((city: string) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* MIN RATING */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-bold uppercase text-slate-500">
          Min Rating
        </label>
        <select
          value={local.minRating ?? ""}
          onChange={(e) =>
            setLocal({
              ...local,
              minRating: e.target.value
                ? Number(e.target.value)
                : undefined,
            })
          }
          className="border rounded-lg px-3 py-2 text-sm"
        >
          <option value="">Any</option>
          {[4, 4.5, 4.8].map((r) => (
            <option key={r} value={r}>
              {r}+
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
