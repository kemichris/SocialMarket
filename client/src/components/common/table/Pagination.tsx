
interface PaginationProps {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    pageSize: number;
    onPrevious: () => void;
    onNext: () => void;
}

export function Pagination({
    currentPage,
    totalPages,
    totalItems,
    pageSize,
    onPrevious,
    onNext,
}: PaginationProps) {

    if (totalItems === 0) return null;

    const firstItem = (currentPage - 1) * pageSize + 1;

    const lastItem = Math.min(
        currentPage * pageSize,
        totalItems
    );

    return (
        <div className="flex flex-col gap-3 rounded-xl border border-[#292D35] bg-[#111318] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">

            <p className="text-sm text-gray-400">
                Showing{' '}
                <span className="font-semibold text-white">{firstItem}</span>
                {' '}to{' '}
                <span className="font-semibold text-white">{lastItem}</span>
                {' '}of{' '}
                <span className="font-semibold text-white">{totalItems}</span>
                {' '}results
            </p>

            {totalPages > 1 && (
                <div className="flex items-center gap-2">

                    <button
                        onClick={onPrevious}
                        disabled={currentPage === 1}
                        className="rounded-lg border border-[#292D35] px-3 py-2 text-sm text-muted-light transition hover:bg-[#191C23] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Previous
                    </button>

                    <span className="min-w-16 text-center text-sm font-medium text-white">
                        {currentPage} / {totalPages}
                    </span>

                    <button
                        onClick={onNext}
                        disabled={currentPage === totalPages}
                        className="rounded-lg border border-[#292D35] px-3 py-2 text-sm text-gray-300 transition hover:bg-[#191C23] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Next
                    </button>

                </div>
            )}

        </div>
    );
}
