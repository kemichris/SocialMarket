import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import { Table } from '../../common/table/Table';
import type { TableColumn } from '../../common/table/tableTypes';

import { getCatalogueManagement } from '../../../services/catalogue.service';
import { getApiErrorMessage } from '../../../utils/apiError';

import { Loader } from '../../common/Loader';

interface CatalogueItem {
  id: string;
  service: {
    id: string;
    name: string;
    slug: string;
  };
  country: {
    id: string;
    name: string;
    code: string;
    flag: string;
  };
  supplier: {
    id: string;
    name: string;
  };
  supplierPrice: number;
  supplierCost: number;
  markupValue: number;
  sellingPrice: number;
  isAvailable: boolean;
}

interface PaginationData {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

const PAGE_SIZE = 20;

const formatNaira = (amount: number) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 2,
  }).format(amount);

const formatUSD = (amount: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(amount);

export default function CatalogueTable() {
  const [catalogue, setCatalogue] = useState<CatalogueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    limit: PAGE_SIZE,
    total: 0,
    totalPages: 0,
  });

  // Fetch catalogue for a particular page
  const fetchCatalogue = useCallback(
    async (page = 1, searchTerm = search) => {
      try {
        setLoading(true);

        const response = await getCatalogueManagement({
          page,
          limit: PAGE_SIZE,
          search: searchTerm,
        });

        setCatalogue(response.data);
        setPagination(response.pagination);
      } catch (error) {
        console.error('Failed to fetch catalogue:', error);

        toast.error(
          getApiErrorMessage(error, 'Failed to load catalogue'),
        );
      } finally {
        setLoading(false);
      }
    },
    [search],
  );

  // Initial request and debounced search
  useEffect(() => {
    let ignore = false;

    const timeout = setTimeout(async () => {
      try {
        setLoading(true);

        const response = await getCatalogueManagement({
          page: 1,
          limit: PAGE_SIZE,
          search,
        });

        if (ignore) return;

        setCatalogue(response.data);
        setPagination(response.pagination);
      } catch (error) {
        if (ignore) return;

        console.error('Failed to fetch catalogue:', error);

        toast.error(
          getApiErrorMessage(error, 'Failed to load catalogue'),
        );
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      ignore = true;
      clearTimeout(timeout);
    };
  }, [search]);

  const columns: TableColumn<CatalogueItem>[] = [
    {
      key: 'service',
      label: 'Service',
      render: (row) => (
        <div className="flex flex-col gap-1">
          <span className="font-medium text-white">
            {row.service.name}
          </span>
          <span className="text-xs text-gray-500">
            {row.service.slug}
          </span>
        </div>
      ),
    },
    {
      key: 'country',
      label: 'Country',
      render: (row) => (
        <div className="flex items-center gap-2">
          <span>{row.country.flag}</span>
          <div className="flex flex-col gap-1">
            <span className="text-white">{row.country.name}</span>
            <span className="text-xs text-gray-500">
              {row.country.code}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: 'supplier',
      label: 'Supplier',
      render: (row) => row.supplier.name,
    },
    {
      key: 'supplierPrice',
      label: 'Supplier Price',
      render: (row) => (
        <span className="text-gray-300">
          {formatUSD(row.supplierPrice)}
        </span>
      ),
    },
    {
      key: 'supplierCost',
      label: 'Cost (NGN)',
      render: (row) => formatNaira(row.supplierCost),
    },
    {
      key: 'markupValue',
      label: 'Markup',
      render: (row) => (
        <span className="text-green-400">
          {formatNaira(row.markupValue)}
        </span>
      ),
    },
    {
      key: 'sellingPrice',
      label: 'Selling Price',
      render: (row) => (
        <span className="font-medium text-white">
          {formatNaira(row.sellingPrice)}
        </span>
      ),
    },
    {
      key: 'isAvailable',
      label: 'Availability',
      render: (row) => (
        <span
          className={`rounded-full px-3 py-1 text-xs ${
            row.isAvailable
              ? 'bg-green-500/10 text-green-400'
              : 'bg-red-500/10 text-red-400'
          }`}
        >
          {row.isAvailable ? 'Available' : 'Unavailable'}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">
            Catalogue Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage supplier costs, global markup, and selling prices.
          </p>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <Table
          columns={columns}
          data={catalogue}
          loading={loading}
          getRowKey={(row) => row.id}
          emptyMessage="No catalogue records available"
          currentPage={pagination.page}
          totalPages={pagination.totalPages}
          totalItems={pagination.total}
          pageSize={pagination.limit}
          onPageChange={(page) => fetchCatalogue(page, search)}
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search service, country or supplier..."
        />
      )}
    </div>
  );
}