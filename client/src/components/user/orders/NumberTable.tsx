import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { FaCopy } from "react-icons/fa";

import { Table } from "../../common/table/Table";
import type { TableColumn } from "../../common/table/tableTypes";

import { getNumberOrders } from "../../../services/order.service";

import { Loader } from "../../common/Loader";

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

const PAGE_SIZE = 10;

const formatNaira = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2,
  }).format(amount);

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function NumberTable() {
  const [page, setPage] = useState(1);

  const { data, isPending, isError, isFetching, refetch } = useQuery({
    queryKey: ["number-orders", page],
    queryFn: async () => {
      const response = await getNumberOrders(page, PAGE_SIZE);
      return response.data;
    },
  });

  const copyToClipboard = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success("Copied to clipboard.");
    } catch {
      toast.error("Unable to copy.");
    }
  };

  const columns: TableColumn<NumberOrder>[] = [
    {
      key: "service",
      label: "Service",
      render: (row) => (
        <span className="font-medium text-white">{row.service ?? "N/A"}</span>
      ),
    },
    {
      key: "phoneNumber",
      label: "Phone Number",
      render: (row) => (
        <div className="flex items-center gap-2">
          <span className="text-white">{row.phoneNumber ?? "N/A"}</span>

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
      key: "activationCode",
      label: "Activation Code",
      render: (row) => (
        <div className="flex items-center gap-2">
          <span className="font-medium text-green-400">
            {row.activationCode ?? "No code received"}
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
      key: "reference",
      label: "Reference",
      render: (row) => <span className="text-gray-400">{row.reference}</span>,
    },
    {
      key: "amount",
      label: "Amount",
      render: (row) => (
        <span className="font-medium text-white">
          {formatNaira(row.amount)}
        </span>
      ),
    },
    {
      key: "date",
      label: "Date",
      render: (row) => (
        <span className="text-gray-400">{formatDate(row.date)}</span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
          {row.status}
        </span>
      ),
    },
  ];

  if (isPending) {
    return <Loader />;
  }

  if (isError && !data) {
    return (
      <div className="flex flex-col items-center gap-3 py-10">
        <p className="text-sm text-muted">Unable to load number history.</p>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="rounded-lg bg-primary px-5 py-2 text-sm text-white disabled:opacity-50"
        >
          {isFetching ? "Retrying..." : "Try again"}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-semibold text-white">Number History</h1>

        <p className="mt-1 text-sm text-gray-500">
          View your previous number purchases and activation codes.
        </p>
      </div>

      {isError && data && (
        <div className="flex flex-wrap items-center gap-3 rounded-lg bg-yellow-50 p-3 text-sm text-yellow-800">
          <span>Unable to connect. Showing previously loaded data.</span>

          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="font-semibold underline disabled:opacity-50"
          >
            {isFetching ? "Retrying..." : "Retry"}
          </button>
        </div>
      )}

      <Table
        columns={columns}
        data={data?.orders ?? []}
        loading={isFetching && !data}
        getRowKey={(row) => row.id}
        emptyMessage="You have no completed number orders yet."
        currentPage={data?.pagination.page ?? page}
        totalPages={data?.pagination.totalPages ?? 1}
        totalItems={data?.pagination.total ?? 0}
        pageSize={PAGE_SIZE}
        onPageChange={setPage}
      />
    </div>
  );
}
