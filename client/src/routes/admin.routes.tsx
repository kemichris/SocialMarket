import { AdminLayout } from "../pages/layouts/AdminLayout";
import { WorkspacePage } from "../pages/WorkspacePage";

export const adminRoutes = [
  {
    element: <AdminLayout />,
    children: [
      {
        path: "/admin",
        element: <WorkspacePage />,
      },
    ],
  },
];
