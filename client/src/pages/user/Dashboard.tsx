import { useQuery } from '@tanstack/react-query';

import { FaCoins, FaMoneyBill } from 'react-icons/fa';
import { MdOutlineStayCurrentPortrait } from 'react-icons/md';

import { Stats } from '../../components/user/Stats';
import { QuickActions } from '../../components/user/QuickActions';
import { RecentTransaction } from '../../components/user/RecentTransaction';
import { Loader } from '../../components/common/Loader';

import { getUserDashboard } from '../../services/user.service';

export interface DashboardData {
  walletBalance: number;
  purchaseCount: number;
  totalSpend: number;
  recentTransactions: {
    id: string;
    date: string;
    reference: string;
    type: string;
    amount: number;
    status: string;
  }[];
}

export function Dashboard() {
  const {
    data: dashboard,
    isPending,
    isError,
    isFetching,
    refetch,
  } = useQuery<DashboardData>({
    queryKey: ['user-dashboard'],
    queryFn: async () => {
      const response = await getUserDashboard();
      return response.data;
    },
  });

  const handleRetry = () => {
    refetch();
  };

  const statDatas = [
    {
      icon: FaMoneyBill,
      title: 'Balance',
      value: `₦${(dashboard?.walletBalance ?? 0).toLocaleString('en-NG')}`,
      bg: 'bg-green',
    },
    {
      icon: MdOutlineStayCurrentPortrait,
      title: 'Total Rentals',
      value: dashboard?.purchaseCount ?? 0,
      bg: 'bg-blue-light',
    },
    {
      icon: FaCoins,
      title: 'Total Spending',
      value: `₦${(dashboard?.totalSpend ?? 0).toLocaleString('en-NG')}`,
      bg: 'bg-secondary',
    },
  ];

  // Initial loading with no cached data.
  if (isPending && !dashboard) {
    return <Loader />;
  }

  // Request failed and no cached data is available.
  if (isError && !dashboard) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-10">
        <p className="text-sm text-muted">
          Unable to load your dashboard.
        </p>

        <button
          type="button"
          onClick={handleRetry}
          disabled={isFetching}
          className="
            flex items-center gap-2
            rounded-lg bg-primary px-5 py-2
            text-sm font-medium text-white
            transition hover:opacity-80
            disabled:cursor-not-allowed disabled:opacity-50
          "
        >
          {isFetching && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
          )}
          {isFetching ? 'Retrying...' : 'Try again'}
        </button>
      </div>
    );
  }

  return (
    <>
      <title>Numly Virtual | Account</title>

      {/* Cached dashboard data is being displayed. */}
      {isError && dashboard && (
        <div className="mb-4 flex flex-wrap items-center gap-3 rounded-lg bg-yellow-50 p-3 text-sm text-yellow-800">
          <span>
            Check internet connection and
          </span>

          <button
            type="button"
            onClick={handleRetry}
            disabled={isFetching}
            className="
              flex items-center gap-2
              font-semibold underline
              disabled:cursor-not-allowed disabled:opacity-50
            "
          >
            {isFetching && (
              <span className="h-3 w-3 animate-spin rounded-full border-2 border-yellow-800 border-t-transparent" />
            )}
            {isFetching ? 'Retrying...' : 'Retry'}
          </button>
        </div>
      )}

      {isFetching && !isError && (
        <p className="mb-3 text-sm text-gray-500">
          Updating dashboard...
        </p>
      )}

      <Stats statsDatas={statDatas} />

      <QuickActions />

      <RecentTransaction
        transactions={dashboard?.recentTransactions ?? []}
      />
    </>
  );
}