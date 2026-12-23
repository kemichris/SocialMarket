import { DashboardLayout } from "../pages/layouts/DashboardLayout";
import { BuyNumber } from "../pages/user/BuyNumber";
import { Dashboard } from "../pages/user/Dashboard";
import { NumberHistory } from "../pages/user/NumberHistory";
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
                path: "/dashboard/number/buy",
                element: <BuyNumber />,
            },
        ],
    },
];
