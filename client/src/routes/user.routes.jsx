import { DashboardLayout } from "../pages/layouts/DashboardLayout";
import { BuyNumber } from "../pages/user/BuyNumber";
import { Dashboard } from "../pages/user/Dashboard";
import { Deposit } from "../pages/user/Deposit";
import { DepositVerify } from "../pages/user/DepositVerify";
import { NumberHistory } from "../pages/user/NumberHistory";
import { Transactions } from "../pages/user/Transactions";
export const userRoutes = [
    {
        element: <DashboardLayout />,
        children: [
            {
                path: "/dashboard",
                element: <Dashboard />,
            },
            {
                path: "/dashboard/number",
                element: <NumberHistory />,
            },
            {
                path: "/dashboard/buy",
                element: <BuyNumber />,
            },
            {
                path: "/dashboard/deposit",
                element: <Deposit />,
            },
            {
                path: "/dashboard/deposit/verify",
                element: <DepositVerify />,
            },

            {
                path: "/dashboard/wallet/transactions",
                element: <Transactions />,
            },
        ],
    },
];
