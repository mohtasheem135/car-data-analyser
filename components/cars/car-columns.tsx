"use client";

import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { CarSummary } from "@/lib/types/car";
import { formatDateTime } from "@/lib/utils/time-utils";
import { Star } from "lucide-react";

export const carColumns: ColumnDef<CarSummary>[] = [
  {
    accessorKey: "vehicle_id",
    header: "Vehicle",
    cell: ({ row }) => {
      const car = row.original;
      return (
        <div className="flex flex-col">
          <span className="font-bold">
            {car.make} {car.model} {car.year}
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
    accessorKey: "completed_trips",
    header: "Completed Trips",
    cell: ({ row }) => {
      console.log("PPP ", row);
      const completed_trips = `${row.original.completed_trips}`;
      return (
        <div className="flex items-center">
          <span>
            {completed_trips}
          </span>
          <span className="ml-2 flex items-center">
            (
            {row.original.rating}<Star className="inline ml-1 text-[#FFD700] h-4 w-4" />
            )
          </span>
        </div>
      );
    },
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
