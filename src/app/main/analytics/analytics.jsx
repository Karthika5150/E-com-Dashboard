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

export default function DataTableAnalytics() {
  const data = [
    {
      id: 1,

      name: "Karthika",

      email: "karthika@gmail.com",

      role: "Admin",
    },

    {
      id: 2,

      name: "Rahul",

      email: "rahul@gmail.com",

      role: "User",
    },

    {
      id: 3,

      name: "Priya",

      email: "priya@gmail.com",

      role: "Editor",
    },

    {
      id: 4,

      name: "Arun",

      email: "arun@gmail.com",

      role: "Manager",
    },
  ];

  const columns = [
    {
      accessorKey: "id",

      header: "ID",
    },

    {
      accessorKey: "name",

      header: "Name",
    },

    {
      accessorKey: "email",

      header: "Email",
    },

    {
      accessorKey: "role",

      header: "Role",
    },
  ];

  const table = useReactTable({
    data,

    columns,

    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="">
      <div className="rounded-lg border overflow-hidden">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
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
                        cell.column.columnDef.cell ?? (() => cell.getValue()),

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
                  className="text-center h-20"
                >
                  No Data Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
