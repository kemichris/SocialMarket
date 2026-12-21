import { Table } from '../../common/table/Table';
import type { TableColumn } from '../../common/table/tableTypes';

interface Supplier {
    id: string;
    name: string;
    balance: number;
    status: 'Active' | 'Inactive';
}

const suppliers: Supplier[] = [
    {
        id: '1',
        name: '5SIM',
        balance: 250,
        status: 'Active',
    },
    {
        id: '2',
        name: 'SMS Activate',
        balance: 180,
        status: 'Active',
    },
];

const columns: TableColumn<Supplier>[] = [
    {
        key: 'name',
        label: 'Supplier',
    },
    {
        key: 'balance',
        label: 'Balance',
        render: (row) => `$${row.balance.toFixed(2)}`,
    },
    {
        key: 'status',
        label: 'Status',
        render: (row) => (
            <span className={`rounded-full px-3 py-1 text-xs ${
                row.status === 'Active'
                    ? 'bg-green-500/10 text-green-400'
                    : 'bg-red-500/10 text-red-400'
            }`}>
                {row.status}
            </span>
        ),
    },
    {
        key: 'actions',
        label: 'Actions',
        render: (row) => (
            <div className="flex gap-3">
                <button
                    onClick={(event) => {
                        event.stopPropagation();
                        console.log('View', row.id);
                    }}
                    className="text-blue-400"
                >
                    View
                </button>

                <button
                    onClick={(event) => {
                        event.stopPropagation();
                        console.log('Edit', row.id);
                    }}
                    className="text-gray-400"
                >
                    Edit
                </button>
            </div>
        ),
    },
];

export default function ProvidersTable() {
    return (
        <div className="space-y-6">
            <h1 className="text-xl font-semibold text-white">
                Suppliers
            </h1>

            <Table
                columns={columns}
                data={suppliers}
                pageSize={10}
                getRowKey={(row) => row.id}
                emptyMessage="No suppliers available"
            />
        </div>
    );
}
