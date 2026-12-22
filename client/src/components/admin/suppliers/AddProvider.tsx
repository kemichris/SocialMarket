
import { useState } from 'react';
import { IoClose } from 'react-icons/io5';

interface ProviderFormData {
    name: string;
    slug: string;
    apiBaseUrl: string;
    currency: string;
}

interface AddProviderProps {
    onClose: () => void;
    onSubmit: (data: ProviderFormData) => Promise<void>;
}

export function AddProvider({ onClose, onSubmit }: AddProviderProps) {
    const [formData, setFormData] = useState<ProviderFormData>({
        name: '',
        slug: '',
        apiBaseUrl: '',
        currency: 'USD',
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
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
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            onClick={onClose}
        >
            <section
                className="w-full max-w-lg rounded-xl border border-border-dark bg-bg-dark p-6 shadow-2xl"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-white">
                            Add Provider
                        </h2>
                        <p className="mt-1 text-sm text-muted">
                            Add a new supplier to Numly.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="text-muted hover:text-white"
                    >
                        <IoClose size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                        <label className="text-sm text-gray-300">
                            Provider Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. 5SIM"
                            required
                            className="w-full rounded-lg border border-border-dark bg-card-dark px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm text-gray-300">
                            Slug
                        </label>
                        <input
                            type="text"
                            name="slug"
                            value={formData.slug}
                            onChange={handleChange}
                            placeholder="e.g. 5sim"
                            required
                            className="w-full rounded-lg border border-border-dark bg-card-dark px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm text-gray-300">
                            API Base URL
                        </label>
                        <input
                            type="url"
                            name="apiBaseUrl"
                            value={formData.apiBaseUrl}
                            onChange={handleChange}
                            placeholder="https://api.example.com"
                            required
                            className="w-full rounded-lg border border-border-dark bg-card-dark px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm text-gray-300">
                            Currency
                        </label>
                        <select
                            name="currency"
                            value={formData.currency}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-border-dark bg-card-dark px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                        >
                            <option value="USD">USD - US Dollar</option>
                            <option value="EUR">EUR - Euro</option>
                            <option value="GBP">GBP - British Pound</option>
                            <option value="NGN">NGN - Nigerian Naira</option>
                        </select>
                    </div>

                    <div className="flex justify-end gap-3 pt-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg border border-border-dark px-5 py-3 text-sm text-gray-300 hover:bg-card-dark"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading ? 'Adding...' : 'Add Provider'}
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
}
