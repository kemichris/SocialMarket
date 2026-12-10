// import { DashboardLayout } from '../pages/layout/DashboardLayout';



export const userRoutes = [
    {
            element: <DashboardLayout />,
            children: [
                {
                    path: '/dashboard',
                    element: <Dashboard />
                },
            
            ]
    }
];
