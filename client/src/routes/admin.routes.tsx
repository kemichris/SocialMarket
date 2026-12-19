import { AdminLayout } from "../pages/layouts/AdminLayout";
import { Dashboard } from "../pages/admin/Dashboard";

export const adminRoutes = [
  {
    element: <AdminLayout />,
    children: [
      {
        path: "/admin",
        element: <Dashboard />,
      },
    ],
  },
];
