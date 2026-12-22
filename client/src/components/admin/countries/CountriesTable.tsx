
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaPen } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

import { Table } from "../../common/table/Table";
import type { TableColumn } from "../../common/table/tableTypes";

import { getApiErrorMessage } from "../../../utils/apiError";
import { getCountries } from "../../../services/catalogue.service";
import { Loader } from "../../common/Loader";

interface Country {
  id: string;
  name: string;
  isoCode: string;
  dialCode: string;
  flag: string;
  isActive: boolean;
}

interface PaginationData {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

const PAGE_SIZE = 20;

export function CountriesTable() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    limit: PAGE_SIZE,
    total: 0,
    totalPages: 0,
  });

  // Fetch countries for a particular page
  const fetchCountries = useCallback(
    async (page = 1, searchTerm = search) => {
      try {
        setLoading(true);

        const response = await getCountries({
          page,
          limit: PAGE_SIZE,
          search: searchTerm,
        });

        setCountries(response.data);
        setPagination(response.pagination);

        return response;
      } catch (error) {
        console.error("Failed to fetch countries:", error);

        toast.error(
          getApiErrorMessage(error, "Failed to load countries"),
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

        const response = await getCountries({
          page: 1,
          limit: PAGE_SIZE,
          search,
        });

        if (ignore) return;

        setCountries(response.data);
        setPagination(response.pagination);
      } catch (error) {
        if (ignore) return;

        console.error("Failed to fetch countries:", error);

        toast.error(
          getApiErrorMessage(error, "Failed to load countries"),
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

  const columns: TableColumn<Country>[] = [
    {
      key: "name",
      label: "Country",
      render: (row) => (
        <div className="flex items-center gap-3">
          <span className="text-2xl">{row.flag}</span>

          <div className="flex flex-col gap-1">
            <span className="font-medium text-white">{row.name}</span>
            <span className="text-xs text-gray-500">{row.isoCode}</span>
          </div>
        </div>
      ),
    },
    {
      key: "dialCode",
      label: "Dial Code",
      render: (row) => `+${row.dialCode.replace(/^\+/, "")}`,
    },
    {
      key: "isoCode",
      label: "ISO Code",
    },
    {
      key: "isActive",
      label: "Status",
      render: (row) => (
        <span
          className={`rounded-full px-3 py-1 text-xs ${
            row.isActive
              ? "bg-green-500/10 text-green-400"
              : "bg-red-500/10 text-red-400"
          }`}
        >
          {row.isActive ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              console.log(`Edit ${row.name}`);
            }}
            className="text-gray-400"
            aria-label={`Edit ${row.name}`}
          >
            <FaPen />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              console.log(`Delete ${row.name}`);
            }}
            className="text-red-500"
            aria-label={`Delete ${row.name}`}
          >
            <MdDelete />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-white">
          Countries
        </h1>
      </div>

      {loading && countries.length === 0 ? (
        <Loader />
      ) : (
        <Table
          columns={columns}
          data={countries}
          loading={loading}
          getRowKey={(row) => row.id}
          emptyMessage="No countries available"
          currentPage={pagination.page}
          totalPages={pagination.totalPages}
          totalItems={pagination.total}
          pageSize={pagination.limit}
          onPageChange={(page) => fetchCountries(page, search)}
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search countries..."
        />
      )}
    </div>
  );
}
