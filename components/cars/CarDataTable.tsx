"use client";

import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Props<TData> {
  columns: any[];
  data: TData[];

  // 🔑 NEW
  pageIndex: number;
  pageSize: number;
  pageCount: number;
}

export function CarDataTable<TData>({
  columns,
  data,
  pageIndex,
  pageSize,
  pageCount,
}: Props<TData>) {
  const table = useReactTable({
    data,
    columns,

    // 🔑 REQUIRED
    manualPagination: true,
    pageCount,

    state: {
      pagination: {
        pageIndex,
        pageSize,
      },
    },

    getCoreRowModel: getCoreRowModel(),

    getRowId: (row: any) => row.vehicle_id,
  });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((hg) => (
            <TableRow key={hg.id}>
              {hg.headers.map((header) => (
                <TableHead key={header.id}>
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(
                      cell.column.columnDef.cell,
                      cell.getContext()
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                className="text-center py-10 text-slate-400"
              >
                No vehicles found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
