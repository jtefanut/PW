"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface TableProps<T extends Record<string, any>> {
  columns: ColumnDef<T>[];
  data: T[];
  className?: string;
  loading?: boolean;
  emptyMessage?: string;
}

export interface ColumnDef<T extends Record<string, any>> {
  key: keyof T;
  header: string;
  className?: string;
  cellClassName?: string;
  render?: (value: any, row: T) => React.ReactNode;
}

export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  className,
  loading = false,
  emptyMessage = "No data available",
}: TableProps<T>) {
  if (loading) {
    return (
      <div className="animate-pulse flex items-center justify-center py-12">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-card" />
          <p className="text-sm text-text-secondary">Loading...</p>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="bg-card rounded-lg border border-border shadow-card p-6 text-center">
        <p className="text-sm text-text-secondary">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full text-sm text-left">
        <thead className="bg-bg text-text-muted">
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.key)}
                className={cn(
                  "px-4 py-3 font-medium text-xs uppercase tracking-wider",
                  column.cellClassName
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle">
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="hover:bg-card/50 transition-colors"
            >
              {columns.map((column) => {
                const value = row[column.key];
                return (
                  <td
                    key={String(column.key)}
                    className={cn(
                      "px-4 py-3 text-text-secondary",
                      column.cellClassName
                    )}
                  >
                    {column.render ? (
                      column.render(value, row)
                    ) : (
                      <span>{String(value)}</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
