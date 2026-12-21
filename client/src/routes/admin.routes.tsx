import { AdminLayout } from "../pages/layouts/AdminLayout";
import { Dashboard } from "../pages/admin/Dashboard";
import { Providers } from "../pages/admin/Providers";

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
    ],
  },
];
