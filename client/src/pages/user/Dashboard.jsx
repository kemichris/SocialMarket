
import { useEffect, useState } from 'react';
import { FaCoins, FaMoneyBill } from 'react-icons/fa';
import { MdOutlineStayCurrentPortrait } from 'react-icons/md';

import { Stats } from '../../components/user/Stats';
import { QuickActions } from '../../components/user/QuickActions';
import { RecentTransaction } from '../../components/user/RecentTransaction';
import { Loader } from '../../components/common/Loader';
import { getUserDashboard } from '../../services/user.service';

import { formatMoney } from '../../utils/formatMoney';

export function Dashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await getUserDashboard();
                setDashboard(response.data);
            } catch (error) {
                console.error('Failed to fetch dashboard:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading || !dashboard) {
        return <Loader />;
    }

    const statDatas = [
        {
          
            icon: FaMoneyBill,
            title: 'Balance',
            value: formatMoney(dashboard.walletBalance),
            bg: 'bg-green',
        },
        {
            icon: MdOutlineStayCurrentPortrait,
            title: 'Total Rentals',
            value: dashboard.purchaseCount,
            bg: 'bg-blue-light',
        },
        {
            icon: FaCoins,
            title: 'Total Spending',
            value: formatMoney(dashboard.totalSpend),
            bg: 'bg-secondary',
        },
    ];

    return (
        <>
            <title>Numly Virtual | Account</title>

            <Stats statsDatas={statDatas} />

            <QuickActions />

            <RecentTransaction
                transactions={dashboard.recentTransactions ?? []}
            />
        </>
    );
}
