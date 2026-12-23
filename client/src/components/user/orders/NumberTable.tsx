
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaCopy } from 'react-icons/fa';

import { Table } from '../../common/table/Table';
import type { TableColumn } from '../../common/table/tableTypes';

import { getNumberOrders } from '../../../services/order.service';
import { getApiErrorMessage } from '../../../utils/apiError';

import { Loader } from '../../common/Loader';

interface NumberOrder {
  id: string;
  reference: string;
  service: string | null;
  phoneNumber: string | null;
  activationCode: string | null;
  amount: number;
  status: string;
  date: string;
  completedAt: string | null;
}

interface PaginationData {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

const PAGE_SIZE = 10;

const formatNaira = (amount: number) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 2,
  }).format(amount);

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

export default function NumberTable() {
  const [orders, setOrders] = useState<NumberOrder[]>([]);
  const [loading, setLoading] = useState(true);

  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    limit: PAGE_SIZE,
    total: 0,
    totalPages: 0,
  });

  const fetchOrders = useCallback(async (page = 1) => {
    try {
      setLoading(true);

      const response = await getNumberOrders(page, PAGE_SIZE);

      setOrders(response.data.orders);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Failed to fetch number orders:', error);

      toast.error(
        getApiErrorMessage(error, 'Failed to load number history.'),
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders(1);
  }, [fetchOrders]);

  const copyToClipboard = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success('Copied to clipboard.');
    } catch {
      toast.error('Unable to copy.');
    }
  };

  const columns: TableColumn<NumberOrder>[] = [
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
              onClick={() => copyToClipboard(row.phoneNumber!)}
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
              onClick={() => copyToClipboard(row.activationCode!)}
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

      {loading ? (
        <Loader />
      ) : (
        <Table
          columns={columns}
          data={orders}
          loading={loading}
          getRowKey={(row) => row.id}
          emptyMessage="You have no completed number orders yet."
          currentPage={pagination.page}
          totalPages={pagination.totalPages}
          totalItems={pagination.total}
          pageSize={pagination.limit}
          onPageChange={fetchOrders}
        />
      )}
    </div>
  );
}
