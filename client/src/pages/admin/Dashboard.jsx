import { FaCoins } from "react-icons/fa";
import { Stats } from "../../components/admin/Stats";
import { SalesProfitChart } from "../../components/admin/SalesProfitChart";
import { OrderStatusChart } from "../../components/admin/OrderStatusChart";
import { RecentTransactions } from "../../components/admin/RecenTransaction";
export function Dashboard() {
    const statDatas = [
        {
            icon: FaCoins,
            title: "Total Sales",
            value: 50000,
            bg: "bg-green",
        },
        {
            icon: FaCoins,
            title: "Gross Profit",
            value: 50000,
            bg: "bg-blue-light",
        },
        {
            icon: FaCoins,
            title: "Total Orders",
            value: 50000,
            bg: "bg-secondary",
        },
        {
            icon: FaCoins,
            title: "Total Customers",
            value: 50000,
            bg: "bg-blue-bright",
        },
        {
            icon: FaCoins,
            title: "Wallet Liability",
            value: 50000,
            bg: "bg-orange",
        },
        {
            icon: FaCoins,
            title: "API Balance",
            value: 50000,
            bg: "bg-green-light",
        },
    ];
    return (<>
      <title>Numly Virtual | Admin</title>
      <Stats statsDatas={statDatas}/>
      <div className="grid grid-cols-1 md:grid-cols-2 my-12 gap-8">
        <SalesProfitChart />
      <OrderStatusChart />
      </div>
      <RecentTransactions />
      
    </>);
}
