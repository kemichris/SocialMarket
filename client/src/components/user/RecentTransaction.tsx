
import { Table } from '../common/table/Table';
import type { TableColumn } from '../common/table/tableTypes';

interface Transaction {
  id: string;
  date: string;
  reference: string;
  type: string;
  amount: number;
  status: string;
}

interface TransactionProps {
  transactions: Transaction[];
}

export function RecentTransaction({ transactions }: TransactionProps) {
  const columns: TableColumn<Transaction>[] = [
    {
      key: 'date',
      label: 'Date',
      render: (row) => (
        <span className="text-gray-400">
          {new Date(row.date).toLocaleDateString('en-NG', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })}
        </span>
      ),
    },
    {
      key: 'reference',
      label: 'Reference',
      render: (row) => (
        <span className="font-medium text-white">
          {row.reference}
        </span>
      ),
    },
    {
      key: 'type',
      label: 'Type',
      render: (row) => (
        <span className="text-gray-300">{row.type}</span>
      ),
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (row) => (
        <span className="font-semibold text-white">
          {new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
          }).format(row.amount)}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => {
        const status = row.status.toLowerCase();

        const statusStyle =
          status === 'successful' || status === 'completed'
            ? 'bg-green-500/10 text-green-400'
            : status === 'pending'
              ? 'bg-yellow-500/10 text-yellow-400'
              : 'bg-red-500/10 text-red-400';

        return (
          <span className={`rounded-full px-3 py-1 text-xs ${statusStyle}`}>
            {row.status}
          </span>
        );
      },
    },
  ];

  return (
    <div className="space-y-5 mt-12">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">
          Recent Transactions
        </h2>
      </div>

      <Table
        columns={columns}
        data={transactions}
        getRowKey={(row) => row.id}
        emptyMessage="No recent transactions"
        showPagination={false}
      />
    </div>
  );
}
