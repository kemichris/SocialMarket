import { AdminLayout } from "../pages/layouts/AdminLayout";
import { Dashboard } from "../pages/admin/Dashboard";
import { Providers } from "../pages/admin/Providers";
import { Services } from "../pages/admin/Services";
import { Countries } from "../pages/admin/Countries";
import { Catalogue } from "../pages/admin/Catalogue";
export const adminRoutes = [
    {
        element: <AdminLayout />,
        children: [
            {
                path: "/admin",
                element: <Dashboard />,
            },
            {
                path: "/admin/supply/providers",
                element: <Providers />,
            },
            {
                path: "/admin/supply/services",
                element: <Services />,
            },
            {
                path: "/admin/supply/countries",
                element: <Countries />,
            },
            {
                path: "/admin/supply/catalogue",
                element: <Catalogue />,
            },
        ],
    },
];
