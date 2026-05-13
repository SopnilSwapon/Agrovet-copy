"use client";

import Link from "next/link";
import React from "react";

export type SortOrder = "asc" | "desc";

export type TableColumn<T> = {
  key: keyof T | string;
  header: string;
  minWidth?: string;
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
};

type Meta = {
  page: number;
  page_size: number;
  total_pages: number;
  total_items: number;
};

type ReusableTableProps<T> = {
  data: T[];
  columns: TableColumn<T>[];
  meta: Meta;
  isLoading?: boolean;

  search: string;
  onSearchChange: (value: string) => void;

  sortBy?: string;
  sortOrder?: SortOrder;
  onSortChange?: (sortBy: string, sortOrder: SortOrder) => void;

  onPageChange: (page: number) => void;
  getRowId: (row: T) => string | number;
};

export default function ReusableTable<T>({
  data,
  columns,
  meta,
  isLoading = false,
  search,
  onSearchChange,
  sortBy,
  sortOrder,
  onSortChange,
  onPageChange,
  getRowId,
}: ReusableTableProps<T>) {
  const handleSort = (column: TableColumn<T>) => {
    if (!column.sortable || !onSortChange) return;

    const key = String(column.key);
    const nextOrder: SortOrder =
      sortBy === key && sortOrder === "asc" ? "desc" : "asc";

    onSortChange(key, nextOrder);
  };

  return (
    <div className="box">
      <div className="box-header flex items-center justify-between gap-3">
        <div className="box-title">List</div>

        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search..."
          className="form-control max-w-[250px]"
        />
      </div>

      <div className="box-body">
        <div className="overflow-x-auto">
          <table className="table min-w-full whitespace-nowrap table-hover border table-bordered">
            <thead>
              <tr className="border border-inherit border-solid dark:border-defaultborder/10">
                {columns.map((column) => (
                  <th
                    key={String(column.key)}
                    scope="col"
                    style={{ minWidth: column.minWidth }}
                    onClick={() => handleSort(column)}
                    className={`!text-start !text-[0.85rem] ${
                      column.sortable ? "cursor-pointer select-none" : ""
                    }`}
                  >
                    {column.header}

                    {sortBy === column.key && (
                      <span className="ms-1">
                        {sortOrder === "asc" ? "↑" : "↓"}
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={columns.length} className="text-center py-6">
                    Loading...
                  </td>
                </tr>
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} className="text-center py-6">
                    No data found
                  </td>
                </tr>
              ) : (
                data.map((row) => (
                  <tr
                    key={getRowId(row)}
                    className="border border-inherit border-solid hover:bg-gray-100 dark:border-defaultborder/10 dark:hover:bg-light"
                  >
                    {columns.map((column) => (
                      <td key={String(column.key)}>
                        {column.render
                          ? column.render(row)
                          : String(row[column.key as keyof T] ?? "-")}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
          <p className="text-sm text-gray-500">
            Showing page {meta.page} of {meta.total_pages} — Total{" "}
            {meta.total_items}
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={meta.page <= 1}
              onClick={() => onPageChange(meta.page - 1)}
              className="ti-btn ti-btn-primary ti-btn-sm disabled:opacity-50"
            >
              Previous
            </button>

            <span className="text-sm font-medium">
              {meta.page} / {meta.total_pages}
            </span>

            <button
              disabled={meta.page >= meta.total_pages}
              onClick={() => onPageChange(meta.page + 1)}
              className="ti-btn ti-btn-primary ti-btn-sm disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}