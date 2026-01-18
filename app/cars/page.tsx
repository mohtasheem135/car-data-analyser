"use client";

import { useCarList } from "@/lib/hooks/useCarList";
import { CarFilters, CarListFilters } from "@/components/cars/CarFilters";
import { CarDataTable } from "@/components/cars/CarDataTable";
import { carColumns } from "@/components/cars/car-columns";
import {
  useQueryState,
  parseAsInteger,
  parseAsString,
  parseAsFloat,
} from "nuqs";
import { useMemo } from "react";
import { PaginationState } from "@tanstack/react-table";

export default function CarListPage() {
  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));
  const [make, setMake] = useQueryState("make", parseAsString);
  const [city, setCity] = useQueryState("city", parseAsString);
  const [minRating, setMinRating] = useQueryState("minRating", parseAsFloat);

  const limit = 25;

  const filters: CarListFilters = useMemo(
    () => ({
      make: make ?? undefined,
      city: city ?? undefined,
      minRating: minRating ?? undefined,
    }),
    [make, city, minRating]
  );

  const { data, isLoading, error } = useCarList({
    page,
    limit,
    filters,
  });

  const cars = data?.data ?? [];
  const total = data?.meta.total ?? 0;
  const pageCount = Math.ceil(total / limit);

  // Sync URL state with TanStack Table pagination state
  const pagination = useMemo<PaginationState>(
    () => ({
      pageIndex: page - 1, // Convert 1-based to 0-based
      pageSize: limit,
    }),
    [page, limit]
  );

  const handlePaginationChange = (
    updater: PaginationState | ((old: PaginationState) => PaginationState)
  ) => {
    const newPagination =
      typeof updater === "function" ? updater(pagination) : updater;
    setPage(newPagination.pageIndex + 1); // Convert 0-based back to 1-based
  };

  if (isLoading) {
    return (
      <div className="p-10 text-center">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"></div>
        <p className="mt-2 font-medium">Loading inventory…</p>
      </div>
    );
  }

  if (error) {
    return (
      <p className="p-10 text-center text-red-500">
        Error: {error.message}
      </p>
    );
  }

  return (
    <div className="p-8 max-w-[1400px] mx-auto space-y-6">
      <CarFilters
        value={filters}
        onChange={(next) => {
          setPage(1); // Reset to page 1 when filters change
          setMake(next.make ?? null);
          setCity(next.city ?? null);
          setMinRating(next.minRating ?? null);
        }}
      />

      <CarDataTable
        columns={carColumns}
        data={cars}
        pageCount={pageCount}
        pagination={pagination}
        onPaginationChange={handlePaginationChange}
      />
    </div>
  );
}
