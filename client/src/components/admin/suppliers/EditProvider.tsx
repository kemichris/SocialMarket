
import { useState } from "react";
import { IoClose } from "react-icons/io5";

interface EditProviderData {
  name: string;
  slug: string;
  apiBaseUrl: string;
}

interface EditProviderProps {
  provider: EditProviderData;
  onClose: () => void;
  onSubmit: (data: EditProviderData) => Promise<void>;
}

export function EditProvider({
  provider,
  onClose,
  onSubmit,
}: EditProviderProps) {
  const [formData, setFormData] = useState<EditProviderData>({
    name: provider.name,
    slug: provider.slug,
    apiBaseUrl: provider.apiBaseUrl,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setLoading(true);
      await onSubmit(formData);
      onClose();
    } catch (error) {
      // Parent handles the error and toast.
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-[#292D35] bg-[#111318] p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">
            Edit Provider
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="text-gray-400 transition hover:text-white disabled:opacity-50"
            aria-label="Close modal"
          >
            <IoClose size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Provider Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={loading}
              placeholder="Enter provider name"
              className="w-full rounded-lg border border-[#292D35] bg-[#191C23] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-blue-500 disabled:opacity-50"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Slug
            </label>

            <input
              type="text"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              required
              disabled={loading}
              placeholder="Enter provider slug"
              className="w-full rounded-lg border border-[#292D35] bg-[#191C23] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-blue-500 disabled:opacity-50"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              API URL
            </label>

            <input
              type="url"
              name="apiBaseUrl"
              value={formData.apiBaseUrl}
              onChange={handleChange}
              required
              disabled={loading}
              placeholder="https://api.example.com"
              className="w-full rounded-lg border border-[#292D35] bg-[#191C23] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-blue-500 disabled:opacity-50"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-lg border border-[#292D35] bg-[#191C23] px-5 py-3 text-sm font-medium text-gray-300 transition hover:bg-[#292D35] disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-green px-5 py-3 text-sm font-medium text-white transition hover:bg-green-light disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
