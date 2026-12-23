import { useEffect, useState } from "react";
import { FaCoins, FaMoneyBill } from "react-icons/fa";
import { MdOutlineStayCurrentPortrait } from "react-icons/md";
import { Stats } from "../../components/user/Stats";
import { QuickActions } from "../../components/user/QuickActions";
import { getUserDashboard } from "../../services/user.service";
import { RecentTransaction } from "../../components/user/RecentTransaction";

export function Dashboard() {
  const [dashboard, setDashboard] = useState<{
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
} | null>(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await getUserDashboard();
        console.log(response);
        setDashboard(response.data);
      } catch (error) {
        console.error("Failed to fetch dashboard:", error);
      }
    };

    fetchDashboard();
  }, []);

  const statDatas = [
    {
      icon: FaMoneyBill,
      title: "Balance",
      value: `₦${(dashboard?.walletBalance ?? 0).toLocaleString("en-NG")}`,
      bg: "bg-green",
    },
    {
      icon: MdOutlineStayCurrentPortrait,
      title: "Total Rentals",
      value: dashboard?.purchaseCount ?? 0,
      bg: "bg-blue-light",
    },
    {
      icon: FaCoins,
      title: "Total Spending",
      value: `₦${(dashboard?.totalSpend ?? 0).toLocaleString("en-NG")}`,
      bg: "bg-secondary",
    },
  ];
  return (
    <>
      <title>Numly Virtual | Account</title>
      <Stats statsDatas={statDatas} />
      <QuickActions />
      <RecentTransaction
    transactions={dashboard?.recentTransactions ?? []}
/>
    </>
  );
}
