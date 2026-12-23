import { FaCoins } from "react-icons/fa";
import { Stats } from "../../components/user/Stats";
import { QuickActions } from "../../components/user/QuickActions";


export function Dashboard() {
    const statDatas = [
    {
      icon: FaCoins,
      title: "Balance",
      value: 50000,
      bg: "bg-green",
    },
    {
      icon: FaCoins,
      title: "Total Rentals",
      value: 50000,
      bg: "bg-blue-light",
    },
    {
      icon: FaCoins,
      title: "Total Spending",
      value: 50000,
      bg: "bg-secondary",
    },
  ];
  return (
    <>
      <title>Numly Virtual | Account</title>
      <Stats statsDatas={statDatas} />
      <QuickActions />
      
    </>
  );
}
