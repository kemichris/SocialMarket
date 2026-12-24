
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FiLoader } from 'react-icons/fi';

import { Table } from '../../common/table/Table';
import { Loader } from '../../common/Loader';

import { getPaymentHistory } from '../../../services/deposit.service';
import { formatMoney } from '../../../utils/formatMoney';

const PAGE_SIZE = 15;

const formatDate = (date) =>
    new Date(date).toLocaleString('en-NG', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

const statusStyles = {
    SUCCESSFUL: 'bg-green-500/10 text-green-400',
    PENDING: 'bg-orange-500/10 text-orange-400',
    FAILED: 'bg-red-500/10 text-red-400',
};

export  function PaymentTable() {
    const [page, setPage] = useState(1);
    const [status, setStatus] = useState('');
    const [payments, setPayments] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        const fetchPayments = async () => {
            setLoading(true);

            try {
                const response = await getPaymentHistory(
                    page,
                    PAGE_SIZE,
                    status,
                );

                if (cancelled) return;

                setPayments(response.payments ?? []);
                setPagination(response.pagination ?? null);
            } catch (error) {
                if (cancelled) return;

                console.error('Failed to fetch payment history:', error);
                toast.error('Unable to load payment history.');
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        fetchPayments();

        return () => {
            cancelled = true;
        };
    }, [page, status]);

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
            key: 'amount',
            label: 'Amount',
            render: (row) => (
                <span className="font-medium text-white">
                    {formatMoney(row.amount)}
                </span>
            ),
        },
        {
            key: 'provider',
            label: 'Provider',
            render: (row) => (
                <span className="text-gray-300">
                    {row.provider ?? 'N/A'}
                </span>
            ),
        },
        {
            key: 'paymentMethod',
            label: 'Payment Method',
            render: (row) => (
                <span className="text-gray-300">
                    {row.paymentMethod?.replaceAll('_', ' ') ?? 'N/A'}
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
            render: (row) => {
                const paymentStatus = row.status?.toUpperCase();

                return (
                    <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                            statusStyles[paymentStatus] ??
                            'bg-gray-500/10 text-gray-400'
                        }`}
                    >
                        {paymentStatus}
                    </span>
                );
            },
        },
    ];

    // Show the full loader only during the initial request.
    if (loading && payments.length === 0 && !pagination) {
        return <Loader />;
    }

    return (
        <div className="space-y-6 mt-12">
            <div>
                <div className="flex items-center gap-3">
                    <h1 className="text-lg font-semibold text-white">
                        Payment History
                    </h1>

                    {/* Small loader for pagination and filtering requests */}
                    {loading && (
                        <FiLoader
                            className="animate-spin text-blue-400"
                            size={18}
                        />
                    )}
                </div>

                <p className="mt-1 text-sm text-gray-500">
                    View your wallet deposits and payment transactions.
                </p>
            </div>

            {/* Filter payments by status */}
            <div className="flex flex-wrap items-center gap-3">
                <label
                    htmlFor="payment-status"
                    className="text-sm text-gray-400"
                >
                    Filter by status:
                </label>

                <select
                    id="payment-status"
                    value={status}
                    disabled={loading}
                    onChange={(event) => {
                        setStatus(event.target.value);
                        setPage(1);
                    }}
                    className="rounded-lg border border-border-dark bg-card-dark px-3 py-2 text-sm text-white outline-none disabled:opacity-60"
                >
                    <option value="">All Payments</option>
                    <option value="PENDING">Pending</option>
                    <option value="SUCCESSFUL">Successful</option>
                    <option value="FAILED">Failed</option>
                </select>
            </div>

            <Table
                columns={columns}
                data={payments}
                loading={false}
                getRowKey={(row) => row.id}
                emptyMessage="You have no payment transactions yet."
                currentPage={pagination?.currentPage ?? page}
                totalPages={pagination?.totalPages ?? 1}
                totalItems={pagination?.totalItems ?? 0}
                pageSize={PAGE_SIZE}
                onPageChange={setPage}
            />
        </div>
    );
}
