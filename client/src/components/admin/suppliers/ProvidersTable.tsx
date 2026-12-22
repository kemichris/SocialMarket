import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaPen } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

import { Table } from "../../common/table/Table";
import type { TableColumn } from "../../common/table/tableTypes";

import { AddProvider } from "./AddProvider";

import {
  getSuppliers,
  createSupplier,
} from "../../../services/supplier.service";

interface Supplier {
  id: string;
  name: string;
  slug: string;
  apiBaseUrl: string;
  balance: string;
  status: "ACTIVE" | "INACTIVE" | "MAINTENANCE" | "SUSPENDED";
}

interface ProviderFormData {
  name: string;
  slug: string;
  apiBaseUrl: string;
  currency: string;
}

export default function ProvidersTable() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddProvider, setShowAddProvider] = useState(false);

  const fetchSuppliers = async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);

      const response = await getSuppliers();

      setSuppliers(response.data);
    } catch (error) {
      console.error("Failed to fetch suppliers:", error);
      toast.error("Failed to load suppliers");
    } finally {
      if (showLoader) setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleAddProvider = async (formData: ProviderFormData) => {
    try {
      const res = await createSupplier(formData);

      await fetchSuppliers(false);

      toast.success(res.message || "Provider added successfully");
    } catch (error) {
      console.error("Failed to add supplier:", error);
      toast.error("Failed to add supplier");
      throw error;
    }
  };

  const columns: TableColumn<Supplier>[] = [
    {
      key: "name",
      label: "Supplier",
      render: (row) => (
        <div className="flex flex-col gap-1">
          <span className="font-medium text-white">{row.name}</span>
          <span className="text-xs text-gray-500">{row.slug}</span>
        </div>
      ),
    },
    {
      key: "apiBaseUrl",
      label: "API URL",
    },
    {
      key: "balance",
      label: "Balance",
      render: (row) => `$${row.balance}`,
    },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <span
          className={`rounded-full px-3 py-1 text-xs ${
            row.status === "ACTIVE"
              ? "bg-green-500/10 text-green-400"
              : row.status === "SUSPENDED"
                ? "bg-red-500/10 text-red-400"
                : row.status === "MAINTENANCE"
                  ? "bg-yellow-500/10 text-yellow-400"
                  : "bg-gray-500/10 text-gray-400"
          }`}
        >
          {row.status}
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
              console.log("Edit", row.id);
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
              console.log("Delete", row.id);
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
        <h1 className="text-xl font-semibold text-white">Suppliers</h1>

        <button
          type="button"
          onClick={() => setShowAddProvider(true)}
          className="rounded-lg bg-green px-4 py-3 text-sm font-medium text-white hover:bg-green-light"
        >
          + Add Provider
        </button>
      </div>

      <Table
        columns={columns}
        data={suppliers}
        loading={loading}
        pageSize={10}
        getRowKey={(row) => row.id}
        emptyMessage="No suppliers available"
      />

      {showAddProvider && (
        <AddProvider
          onClose={() => setShowAddProvider(false)}
          onSubmit={handleAddProvider}
        />
      )}
    </div>
  );
}
