import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaPen } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

import { Table } from "../../common/table/Table";
import type { TableColumn } from "../../common/table/tableTypes";

import { AddProvider } from "./AddProvider";
import { EditProvider } from "./EditProvider";
import { ConfirmationModal } from "../../common/ConfirmationModal";

import { Loader } from "../../common/Loader";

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

interface EditProviderData {
  name: string;
  slug: string;
  apiBaseUrl: string;
}

interface PaginationData {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

const PAGE_SIZE = 10;

export default function ProvidersTable() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [search, setSearch] = useState("");

  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    limit: PAGE_SIZE,
    total: 0,
    totalPages: 0,
  });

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

  // Fetch suppliers
  const fetchSuppliers = useCallback(
    async (page = 1, searchTerm = search, showLoader = true) => {
      try {
        if (showLoader) setLoading(true);

        const response = await getSuppliers({
          page,
          limit: PAGE_SIZE,
          search: searchTerm,
        });

        setSuppliers(response.data);
        setPagination(response.pagination);

        return response;
      } finally {
        if (showLoader) setLoading(false);
      }
    },
    [search],
  );

  // Initial fetch and debounced search
  useEffect(() => {
    let ignore = false;

    const timeout = setTimeout(async () => {
      try {
        setLoading(true);

        const response = await getSuppliers({
          page: 1,
          limit: PAGE_SIZE,
          search,
        });

        if (ignore) return;

        setSuppliers(response.data);
        setPagination(response.pagination);
      } catch (error) {
        if (ignore) return;

        console.error("Failed to fetch suppliers:", error);
        toast.error(getApiErrorMessage(error, "Failed to load suppliers"));
      } finally {
        if (!ignore) setLoading(false);
      }
    }, 400);

    return () => {
      ignore = true;
      clearTimeout(timeout);
    };
  }, [search]);

  // Add supplier
  const handleAddProvider = async (formData: ProviderFormData) => {
    let response;

    try {
      response = await createSupplier(formData);
    } catch (error) {
      console.error("Failed to create supplier:", error);
      toast.error(getApiErrorMessage(error, "Failed to add supplier"));
      throw error;
    }

    try {
      await fetchSuppliers(1, search, false);
      toast.success(response.message || "Provider added successfully");
    } catch (error) {
      console.error("Supplier created, but refresh failed:", error);
      toast.success(response.message || "Provider added successfully");
      toast.error(
        getApiErrorMessage(
          error,
          "Provider was added, but the supplier list could not be refreshed.",
        ),
      );
    }
  };

  // Edit supplier
  const handleEditProvider = async (formData: EditProviderData) => {
    if (!selectedProvider) return;

    let response;

    try {
      response = await updateSupplier(selectedProvider.id, formData);
    } catch (error) {
      console.error("Failed to update supplier:", error);
      toast.error(getApiErrorMessage(error, "Failed to update provider"));
      throw error;
    }

    try {
      await fetchSuppliers(pagination.page, search, false);
      toast.success(response.message || "Provider updated successfully");
    } catch (error) {
      console.error("Supplier updated, but refresh failed:", error);
      toast.success(response.message || "Provider updated successfully");
      toast.error(
        getApiErrorMessage(
          error,
          "Provider was updated, but the list could not be refreshed.",
        ),
      );
    }
  };

  // Delete supplier
  const handleDeleteProvider = async (id: string) => {
    try {
      setDeleting(true);

      await deleteSupplier(id);

      setShowModal(false);
      setModalAction(null);
      setModalMessage("");

      toast.success("Provider deleted successfully");

      const nextPage = Math.min(
        pagination.page,
        Math.max(1, Math.ceil((pagination.total - 1) / PAGE_SIZE)),
      );

      try {
        await fetchSuppliers(nextPage, search, false);
      } catch (error) {
        console.error("Supplier deleted, but refresh failed:", error);
        toast.error(
          getApiErrorMessage(
            error,
            "Provider was deleted, but the supplier list could not be refreshed.",
          ),
        );
      }
    } catch (error) {
      console.error("Failed to delete supplier:", error);
      toast.error(getApiErrorMessage(error, "Failed to delete supplier"));
    } finally {
      setDeleting(false);
    }
  };

  // Open delete confirmation
  const openDeleteModal = (supplier: Supplier) => {
    setModalMessage(`Are you sure you want to delete ${supplier.name}?`);

    setModalAction(() => async () => {
      await handleDeleteProvider(supplier.id);
    });

    setShowModal(true);
  };

  // Close delete confirmation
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

      {loading ? (
        <Loader />
      ) : (
        <Table
          columns={columns}
          data={suppliers}
          loading={false}
          getRowKey={(row) => row.id}
          emptyMessage="No suppliers available"
          currentPage={pagination.page}
          totalPages={pagination.totalPages}
          totalItems={pagination.total}
          pageSize={pagination.limit}
          onPageChange={(page) => fetchSuppliers(page, search)}
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search suppliers..."
        />
      )}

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
