import { DashboardLayout } from "../pages/layouts/DashboardLayout";
import { Dashboard } from "../pages/admin/Dashboard";


export const userRoutes = [
  {
    element: <DashboardLayout />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      
    ],
  },
];
