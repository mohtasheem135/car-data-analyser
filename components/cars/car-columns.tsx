"use client";

import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { CarSummary } from "@/lib/types/car";
import { formatDateTime } from "@/lib/utils/time-utils";

export const carColumns: ColumnDef<CarSummary>[] = [
  {
    accessorKey: "vehicle_id",
    header: "Vehicle",
    cell: ({ row }) => {
      const car = row.original;
      return (
        <div className="flex flex-col">
          <span className="font-bold">
            {car.year} {car.make} {car.model}
          </span>
          <span className="text-xs text-slate-400 font-mono">
            ID: {car.vehicle_id}
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: "city",
    header: "Location",
  },
  {
    accessorKey: "avg_daily_price",
    header: "Latest Price",
    cell: ({ getValue }) => (
      <span className="font-black text-blue-600">
        ${getValue<number>()}
      </span>
    ),
  },
  {
    accessorKey: "history_count",
    header: "Data Points",
    cell: ({ getValue }) => {
      const count = getValue<number>();
      return (
        <span
          className={`px-2 py-1 rounded-lg text-xs font-bold border ${
            count > 1
              ? "bg-indigo-50 text-indigo-700 border-indigo-100"
              : "bg-slate-50 text-slate-400 border-slate-100"
          }`}
        >
          {count} {count === 1 ? "Record" : "Records"}
        </span>
      );
    },
  },
  {
    accessorKey: "scraped_at",
    header: "Last Sync",
    cell: ({ getValue }) =>
      formatDateTime(getValue<string>()),
  },
  {
    id: "actions",
    header: "",
    cell: ({ row }) => (
      <Link
        href={`/cars/${row.original.vehicle_id}`}
        className="text-xs font-bold underline"
      >
        ANALYZE
      </Link>
    ),
  },
];
