import { TableHeader } from "./TableHeader";
import { TableBody } from "./TableBody";
import { Pagination } from "./Pagination";

import type { TableColumn } from "./tableTypes";

interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  loading?: boolean;
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
  getRowKey: (row: T) => string;

  currentPage?: number;
  totalPages?: number;
  totalItems?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;

  searchValue?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;

  showPagination?: boolean;
}

export function Table<T>({
  columns,
  data,
  loading = false,
  emptyMessage = "No data found.",
  onRowClick,
  getRowKey,
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  searchValue,
  onSearchChange,
  searchPlaceholder = "Search...",
  showPagination = true,
}: TableProps<T>) {
  return (
    <div className="mb-16 space-y-4">
      {/* Search */}
      {onSearchChange && (
        <div className="flex items-center justify-between">
          <div className="relative w-full max-w-sm">
            <input
              type="text"
              value={searchValue ?? ""}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full rounded-lg border border-border-dark bg-card-dark px-4 py-3 text-sm text-white outline-none placeholder:text-muted-light focus:border-blue-light"
            />
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-border-dark">
        <table className="min-w-full text-left">
          <TableHeader columns={columns} />

          {loading ? (
            <tbody>
              <tr>
                <td
                  colSpan={columns.length}
                  className="py-10 text-center text-sm text-muted-light"
                >
                  Loading data...
                </td>
              </tr>
            </tbody>
          ) : (
            <TableBody
              columns={columns}
              data={data}
              onRowClick={onRowClick}
              getRowKey={getRowKey}
              emptyMessage={emptyMessage}
            />
          )}
        </table>
      </div>

      {/* Pagination */}
      {!loading && showPagination && (
        <Pagination
          currentPage={currentPage ?? 1}
          totalPages={totalPages ?? 1}
          totalItems={totalItems ?? 0}
          pageSize={pageSize ?? 10}
          onNext={() => onPageChange?.((currentPage ?? 1) + 1)}
          onPrevious={() => onPageChange?.((currentPage ?? 1) - 1)}
        />
      )}
    </div>
  );
}
