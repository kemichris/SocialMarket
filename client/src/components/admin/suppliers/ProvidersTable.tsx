import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaPen } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

import { Table } from "../../common/table/Table";
import type { TableColumn } from "../../common/table/tableTypes";

import { AddProvider } from "./AddProvider";
import { EditProvider } from "./EditProvider";
import { ConfirmationModal } from "../../common/ConfirmationModal";

import {
  getSuppliers,
  createSupplier,
  updateSupplier,
  deleteSupplier,
} from "../../../services/supplier.service";

import { getApiErrorMessage } from "../../../utils/apiError";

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
  const [deleting, setDeleting] = useState(false);

  const [showAddProvider, setShowAddProvider] = useState(false);
  const [showEditProvider, setShowEditProvider] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<Supplier | null>(
    null,
  );

  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState<(() => Promise<void>) | null>(
    null,
  );
  const [modalMessage, setModalMessage] = useState("");

  const fetchSuppliers = async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);

      const response = await getSuppliers();

      setSuppliers(response.data);
    } finally {
      if (showLoader) setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers().catch((error) => {
      console.error("Failed to fetch suppliers:", error);
      toast.error(getApiErrorMessage(error, "Failed to load suppliers"));
    });
  }, []);

  const handleAddProvider = async (formData: ProviderFormData) => {
    let res;

    try {
      res = await createSupplier(formData);
    } catch (error) {
      console.error("Failed to create supplier:", error);
      toast.error(getApiErrorMessage(error, "Failed to add supplier"));
      throw error;
    }

    try {
      await fetchSuppliers(false);
      toast.success(res.message || "Provider added successfully");
    } catch (error) {
      console.error("Supplier created, but refresh failed:", error);

      toast.success(res.message || "Provider added successfully");
      toast.error(
        getApiErrorMessage(
          error,
          "Provider was added, but the supplier list could not be refreshed.",
        ),
      );
    }
  };

  const handleEditProvider = async (formData: {
    name: string;
    slug: string;
    apiBaseUrl: string;
  }) => {
    if (!selectedProvider) return;

    try {
      const res = await updateSupplier(selectedProvider.id, formData);

      try {
        await fetchSuppliers(false);
        toast.success(res.message || "Provider updated successfully");
      } catch (error) {
        toast.success(res.message || "Provider updated successfully");
        toast.error(
          getApiErrorMessage(
            error,
            "Provider updated, but the list could not be refreshed.",
          ),
        );
      }
    } catch (error) {
      console.error("Failed to update supplier:", error);
      toast.error(getApiErrorMessage(error, "Failed to update provider"));
      throw error;
    }
  };

  const handleDeleteProvider = async (id: string) => {
    try {
      setDeleting(true);

      await deleteSupplier(id);
    } catch (error) {
      console.error("Failed to delete supplier:", error);
      toast.error(getApiErrorMessage(error, "Failed to delete supplier"));
      return;
    }

    // Deletion succeeded. Refresh is a separate operation.
    setShowModal(false);
    setModalAction(null);
    setModalMessage("");

    toast.success("Provider deleted successfully");

    try {
      await fetchSuppliers(false);
    } catch (error) {
      console.error("Supplier deleted, but refresh failed:", error);

      toast.error(
        getApiErrorMessage(
          error,
          "Provider was deleted, but the supplier list could not be refreshed.",
        ),
      );
    } finally {
      setDeleting(false);
    }
  };

  const openDeleteModal = (supplier: Supplier) => {
    setModalMessage(`Are you sure you want to delete ${supplier.name}?`);

    setModalAction(() => async () => {
      await handleDeleteProvider(supplier.id);
    });

    setShowModal(true);
  };

  const closeDeleteModal = () => {
    if (deleting) return;

    setShowModal(false);
    setModalAction(null);
    setModalMessage("");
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
              setSelectedProvider(row);
              setShowEditProvider(true);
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
              openDeleteModal(row);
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

      {showEditProvider && selectedProvider && (
        <EditProvider
          provider={selectedProvider}
          onClose={() => {
            setShowEditProvider(false);
            setSelectedProvider(null);
          }}
          onSubmit={handleEditProvider}
        />
      )}

      <ConfirmationModal
        isOpen={showModal}
        message={modalMessage}
        onConfirm={() => modalAction?.()}
        onCancel={closeDeleteModal}
        loading={deleting}
      />
    </div>
  );
}
