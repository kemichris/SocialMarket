
import { Navigate, useRoutes } from 'react-router-dom';

import { publicRoutes } from './public.routes';
import { userRoutes } from './user.routes';
import { adminRoutes } from './admin.routes';
import { ProtectedRoute } from './ProtectedRoute';
import ServerError from '../pages/ServerError';

export default function AppRoutes() {
    const routes = [
        {
            path: '/server-error',
            element: <ServerError />,
        },
        ...publicRoutes,
        {
            element: <ProtectedRoute allowedRoles={['user']} />,
            children: userRoutes,
        },
        {
            element: <ProtectedRoute allowedRoles={['admin']} />,
            children: adminRoutes,
        },
        {
            path: '*',
            element: <Navigate to="/not-found" replace />,
        },
    ];

    return useRoutes(routes);
}
