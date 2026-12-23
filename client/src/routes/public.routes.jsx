import { PublicLayout } from "../pages/layouts/PublicLayout";
import { NotFoundPage } from '../pages/NotFoundPage';
import { ForgotPassword } from "../pages/public/ForgotPassword";
import { Home } from "../pages/public/Home";
import { Login } from "../pages/public/Login";
import { Register } from "../pages/public/Register";
import { VerifyEmail } from "../pages/public/VerifyEmail";
export const publicRoutes = [
    {
        path: '/login',
        element: <Login />,
    },
    {
        path: '/register',
        element: <Register />,
    },
    {
        path: '/verify-email',
        element: <VerifyEmail />,
    },
    {
        path: '/forgot-password',
        element: <ForgotPassword />
    },
    {
        element: <PublicLayout />,
        children: [
            {
                path: '/',
                element: <Home />,
            },
            // {
            //     path: '/about',
            //     element: <About />,
            // },
            {
                path: '/not-found',
                element: <NotFoundPage />
            },
        ],
    },
];
