
import type { TableColumn } from './tableTypes';

interface TableBodyProps<T> {
    data: T[];
    columns: TableColumn<T>[];
    onRowClick?: (row: T) => void;
    getRowKey: (row: T) => string;
    emptyMessage?: string;
}

export function TableBody<T>({
    data,
    columns,
    onRowClick,
    getRowKey,
    emptyMessage
}: TableBodyProps<T>) {

    if (!data.length) {
        return (
            <tbody>
                <tr>
                    <td
                        colSpan={columns.length}
                        className="py-10 text-center text-sm text-gray-400"
                    >
                        {emptyMessage}
                    </td>
                </tr>
            </tbody>
        );
    }

    return (
        <tbody className="divide-y divide-[#292D35]">
            {data.map((row) => (
                <tr
                    key={getRowKey(row)}
                    onClick={() => onRowClick?.(row)}
                    className={`
                        transition-colors hover:bg-[#191C23]
                        ${onRowClick ? 'cursor-pointer' : ''}
                    `}
                >
                    {columns.map((column) => (
                        <td
                            key={String(column.key)}
                            className={`px-5 py-4 text-sm text-gray-300 whitespace-nowrap ${column.className || ''}`}
                        >
                            {column.render
                                ? column.render(row)
                                : column.key === 'actions'
                                    ? null
                                    : String(row[column.key] ?? '-')}
                        </td>
                    ))}
                </tr>
            ))}
        </tbody>
    );
}
