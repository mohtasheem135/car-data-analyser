"use client";

import { useCarList } from "@/lib/hooks/useCarList";
import { CarFilters, CarListFilters } from "@/components/cars/CarFilters";
import { CarDataTable } from "@/components/cars/CarDataTable";
import { carColumns } from "@/components/cars/car-columns";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
} from "@/components/ui/pagination";
import {
  useQueryState,
  parseAsInteger,
  parseAsString,
  parseAsFloat,
} from "nuqs";

export default function CarListPage() {
  // Pagination
  const [page, setPage] = useQueryState(
    "page",
    parseAsInteger.withDefault(1)
  );

  // Filters
  const [make, setMake] = useQueryState("make", parseAsString);
  const [city, setCity] = useQueryState("city", parseAsString);
  const [minRating, setMinRating] = useQueryState(
    "minRating",
    parseAsFloat
  );

  const limit = 25;

  const filters: CarListFilters = {
    make: make ?? undefined,
    city: city ?? undefined,
    minRating: minRating ?? undefined,
  };

  const {
    data,
    isLoading,
    isFetching,
    error,
  } = useCarList({
    page,
    limit,
    filters,
  });

  const cars = data?.data ?? [];
  const total = data?.meta.total ?? 0;
  const totalPages = Math.ceil(total / limit);

  if (isLoading || isFetching) {
    return (
      <p className="p-10 text-center font-medium">
        Loading inventory…
      </p>
    );
  }

  if (error) {
    return (
      <p className="p-10 text-center text-red-500">
        {error.message}
      </p>
    );
  }

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      <CarFilters
        value={filters}
        onChange={(next) => {
          // Reset page when filters change
          setPage(1);

          setMake(next.make ?? null);
          setCity(next.city ?? null);
          setMinRating(next.minRating ?? null);
        }}
      />

      <CarDataTable
  columns={carColumns}
  data={cars}
  pageIndex={page - 1}     // 🔁 URL → table
  pageSize={limit}
  pageCount={totalPages}
/>


      

<Pagination className="mt-6">
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious
        href="#"
        onClick={(e) => {
          e.preventDefault();
          if (page > 1) setPage(page - 1);
        }}
        aria-disabled={page === 1}
      />
    </PaginationItem>

    <PaginationItem>
      <span className="text-sm px-2">
        Page {page} of {totalPages}
      </span>
    </PaginationItem>

    <PaginationItem>
      <PaginationNext
        href="#"
        onClick={(e) => {
          e.preventDefault();
          if (page < totalPages) setPage(page + 1);
        }}
        aria-disabled={page >= totalPages}
      />
    </PaginationItem>
  </PaginationContent>
</Pagination>


    </div>
  );
}
