
import { TableHeader } from './TableHeader';
import { TableBody } from './TableBody';
import { Pagination } from './Pagination';
import { usePagination } from './UsePagination';

import type { TableColumn } from './tableTypes';

interface TableProps<T> {
    columns: TableColumn<T>[];
    data: T[];
    pageSize?: number;
    loading?: boolean;
    emptyMessage?: string;
    onRowClick?: (row: T) => void;
    getRowKey: (row: T) => string;
}

export function Table<T>({
    columns,
    data,
    pageSize = 10,
    loading = false,
    emptyMessage = 'No data found.',
    onRowClick,
    getRowKey,
}: TableProps<T>) {

    const {
        currentPage,
        totalPages,
        totalItems,
        paginatedData,
        nextPage,
        previousPage,
    } = usePagination(data, pageSize);

    return (
        <div className="mb-16 space-y-4">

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
                            data={paginatedData}
                            onRowClick={onRowClick}
                            getRowKey={getRowKey}
                            emptyMessage={emptyMessage}
                        />
                    )}

                </table>

            </div>

            {!loading && (
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalItems={totalItems}
                    pageSize={pageSize}
                    onNext={nextPage}
                    onPrevious={previousPage}
                />
            )}

        </div>
    );
}
