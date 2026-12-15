import { AdminLayout } from "../pages/layouts/AdminLayout";
import { WorkspacePage } from "../pages/WorkspacePage";

export const adminRoutes = [
  {
    element: <AdminLayout />,
    children: [
      { path: "/admin", element: <WorkspacePage title="Overview" admin /> },
      ...[
        ["customers", "Customers"],
        ["orders", "Orders"],
        ["rentals", "Rentals"],
        ["providers", "Providers"],
        ["supplier-offers", "Supplier offers"],
        ["pricing", "Pricing management"],
        ["routing", "Supplier routing"],
        ["countries", "Countries"],
        ["services", "Services"],
        ["operators", "Operators"],
        ["wallet-transactions", "Wallet transactions"],
        ["payments", "Payments"],
        ["refunds", "Refunds"],
        ["reports", "Reports"],
        ["activity-logs", "Activity logs"],
        ["settings", "Admin settings"],
      ].map(([path, title]) => ({
        path: `/admin/${path}`,
        element: <WorkspacePage title={title} admin />,
      })),
    ],
  },
];
