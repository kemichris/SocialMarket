import type { TableColumn } from './tableTypes';

interface TableHeaderProps<T> {
    columns: TableColumn<T>[];
}

export function TableHeader<T>({ columns }: TableHeaderProps<T>) {
    return (
        <thead className="bg-blue-dark">
            <tr>
                {columns.map((column) => (
                    <th
                        key={String(column.key)}
                        className={`px-5 py-4 text-left text-sm font-medium text-muted-light whitespace-nowrap ${column.className || ''}`}
                    >
                        {column.label}
                    </th>
                ))}
            </tr>
        </thead>
    );
}
