
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaCopy } from 'react-icons/fa';

import { Table } from '../../common/table/Table';
import { getNumberOrders } from '../../../services/order.service';
import { Loader } from '../../common/Loader';

const PAGE_SIZE = 15;

const formatNaira = (amount) =>
    new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        maximumFractionDigits: 2,
    }).format(amount);

const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-NG', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });

export default function NumberTable() {
    const [page, setPage] = useState(1);
    const [orders, setOrders] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNumberOrders = async () => {
            setLoading(true);

            try {
                const response = await getNumberOrders(page, PAGE_SIZE);

                setOrders(response.data.orders ?? []);
                setPagination(response.data.pagination ?? null);
            } catch (error) {
                console.error('Failed to fetch number history:', error);
                toast.error('Unable to load number history.');
            } finally {
                setLoading(false);
            }
        };

        fetchNumberOrders();
    }, [page]);

    const copyToClipboard = async (value) => {
        try {
            await navigator.clipboard.writeText(value);
            toast.success('Copied to clipboard.');
        } catch {
            toast.error('Unable to copy.');
        }
    };

    const columns = [
        {
            key: 'service',
            label: 'Service',
            render: (row) => (
                <span className="font-medium text-white">
                    {row.service ?? 'N/A'}
                </span>
            ),
        },
        {
            key: 'phoneNumber',
            label: 'Phone Number',
            render: (row) => (
                <div className="flex items-center gap-2">
                    <span className="text-white">
                        {row.phoneNumber ?? 'N/A'}
                    </span>

                    {row.phoneNumber && (
                        <button
                            type="button"
                            onClick={() => copyToClipboard(row.phoneNumber)}
                            className="text-gray-400 transition hover:text-white"
                            title="Copy phone number"
                        >
                            <FaCopy size={12} />
                        </button>
                    )}
                </div>
            ),
        },
        {
            key: 'activationCode',
            label: 'Activation Code',
            render: (row) => (
                <div className="flex items-center gap-2">
                    <span className="font-medium text-green-400">
                        {row.activationCode ?? 'No code received'}
                    </span>

                    {row.activationCode && (
                        <button
                            type="button"
                            onClick={() => copyToClipboard(row.activationCode)}
                            className="text-gray-400 transition hover:text-white"
                            title="Copy activation code"
                        >
                            <FaCopy size={12} />
                        </button>
                    )}
                </div>
            ),
        },
        {
            key: 'reference',
            label: 'Reference',
            render: (row) => (
                <span className="text-gray-400">{row.reference}</span>
            ),
        },
        {
            key: 'amount',
            label: 'Amount',
            render: (row) => (
                <span className="font-medium text-white">
                    {formatNaira(row.amount)}
                </span>
            ),
        },
        {
            key: 'date',
            label: 'Date',
            render: (row) => (
                <span className="text-gray-400">
                    {formatDate(row.date)}
                </span>
            ),
        },
        {
            key: 'status',
            label: 'Status',
            render: (row) => (
                <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                    {row.status}
                </span>
            ),
        },
    ];

    if (loading) {
        return <Loader />;
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-xl font-semibold text-white">
                    Number History
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    View your previous number purchases and activation codes.
                </p>
            </div>

            <Table
                columns={columns}
                data={orders}
                loading={loading}
                getRowKey={(row) => row.id}
                emptyMessage="You have no completed number orders yet."
                currentPage={pagination?.page ?? page}
                totalPages={pagination?.totalPages ?? 1}
                totalItems={pagination?.total ?? 0}
                pageSize={PAGE_SIZE}
                onPageChange={setPage}
            />
        </div>
    );
}
