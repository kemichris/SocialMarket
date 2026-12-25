
import { useEffect, useState } from 'react';
import { FiLoader } from 'react-icons/fi';

import { Table } from '../../common/table/Table';
import { Loader } from '../../common/Loader';

import { getWalletTransactions } from '../../../services/wallet.service';
import { formatMoney } from '../../../utils/formatMoney';

import { getApiErrorMessage } from '../../../utils/apiError';

const PAGE_SIZE = 15;

const formatDate = (date) =>
    new Date(date).toLocaleString('en-NG', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

const typeStyles = {
    DEPOSIT: 'bg-green-500/10 text-green-400',
    PURCHASE: 'bg-blue-500/10 text-blue-400',
    REFUND: 'bg-purple-500/10 text-purple-400',
    ADJUSTMENT: 'bg-orange-500/10 text-orange-400',
};

const statusStyles = {
    SUCCESSFUL: 'bg-green-500/10 text-green-400',
    PENDING: 'bg-orange-500/10 text-orange-400',
    FAILED: 'bg-red-500/10 text-red-400',
    REVERSED: 'bg-gray-500/10 text-gray-400',
};

export default function TransactionTable() {
    const [page, setPage] = useState(1);
    const [type, setType] = useState('');
    const [status, setStatus] = useState('');

    const [transactions, setTransactions] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        const fetchTransactions = async () => {
            setLoading(true);

            try {
                const response = await getWalletTransactions(
                    page,
                    PAGE_SIZE,
                    type,
                    status,
                );

                if (cancelled) return;

                setTransactions(response.transactions ?? []);
                setPagination(response.pagination ?? null);
            } catch (error) {
                if (cancelled) return;

                console.error('Failed to fetch wallet transactions:', error);
                getApiErrorMessage(error);
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        fetchTransactions();

        return () => {
            cancelled = true;
        };
    }, [page, type, status]);

    const columns = [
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
            label: 'Transaction Type',
            render: (row) => (
                <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                        typeStyles[row.type] ??
                        'bg-gray-500/10 text-gray-400'
                    }`}
                >
                    {row.type}
                </span>
            ),
        },
        {
            key: 'amount',
            label: 'Amount',
            render: (row) => (
                <span className="font-medium text-white">
                    {formatMoney(row.amount)}
                </span>
            ),
        },
        {
            key: 'balanceAfter',
            label: 'Balance After',
            render: (row) => (
                <span className="text-gray-300">
                    {formatMoney(row.balanceAfter)}
                </span>
            ),
        },
        {
            key: 'description',
            label: 'Description',
            render: (row) => (
                <span className="text-gray-400">
                    {row.description || 'N/A'}
                </span>
            ),
        },
        {
            key: 'createdAt',
            label: 'Date',
            render: (row) => (
                <span className="text-gray-400">
                    {formatDate(row.createdAt)}
                </span>
            ),
        },
        {
            key: 'status',
            label: 'Status',
            render: (row) => (
                <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                        statusStyles[row.status] ??
                        'bg-gray-500/10 text-gray-400'
                    }`}
                >
                    {row.status}
                </span>
            ),
        },
    ];

    // Show the general loader only during the initial request.
    if (loading && transactions.length === 0 && !pagination) {
        return <Loader />;
    }

    return (
        <div className="space-y-6">
            {/* Page heading */}
            <div>
                <div className="flex items-center gap-3">
                    <h1 className="text-lg font-semibold text-white">
                        Transaction History
                    </h1>

                    {loading && (
                        <FiLoader
                            className="animate-spin text-blue-400"
                            size={18}
                        />
                    )}
                </div>

                <p className="mt-1 text-sm text-gray-500">
                    View all your wallet transactions and activities.
                </p>
            </div>

            {/* Transaction filters */}
            <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                    <label
                        htmlFor="transaction-type"
                        className="text-sm text-gray-400"
                    >
                        Type:
                    </label>

                    <select
                        id="transaction-type"
                        value={type}
                        disabled={loading}
                        onChange={(event) => {
                            setType(event.target.value);
                            setPage(1);
                        }}
                        className="rounded-lg border border-border-dark bg-card-dark px-3 py-2 text-sm text-white outline-none disabled:opacity-60"
                    >
                        <option value="">All Types</option>
                        <option value="DEPOSIT">Deposit</option>
                        <option value="PURCHASE">Purchase</option>
                        <option value="REFUND">Refund</option>
                        <option value="ADJUSTMENT">Adjustment</option>
                    </select>
                </div>

                <div className="flex items-center gap-2">
                    <label
                        htmlFor="transaction-status"
                        className="text-sm text-gray-400"
                    >
                        Status:
                    </label>

                    <select
                        id="transaction-status"
                        value={status}
                        disabled={loading}
                        onChange={(event) => {
                            setStatus(event.target.value);
                            setPage(1);
                        }}
                        className="rounded-lg border border-border-dark bg-card-dark px-3 py-2 text-sm text-white outline-none disabled:opacity-60"
                    >
                        <option value="">All Statuses</option>
                        <option value="PENDING">Pending</option>
                        <option value="SUCCESSFUL">Successful</option>
                        <option value="FAILED">Failed</option>
                        <option value="REVERSED">Reversed</option>
                    </select>
                </div>
            </div>

            {/* Transactions table */}
            <Table
                columns={columns}
                data={transactions}
                loading={false}
                getRowKey={(row) => row.id}
                emptyMessage="You have no wallet transactions yet."
                currentPage={pagination?.page ?? page}
                totalPages={pagination?.totalPages ?? 1}
                totalItems={pagination?.total ?? 0}
                pageSize={PAGE_SIZE}
                onPageChange={setPage}
            />
        </div>
    );
}
