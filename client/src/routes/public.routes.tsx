import { PublicLayout } from "../pages/layouts/PublicLayout";
import { NotFoundPage } from '../pages/NotFoundPage';
import { Home } from "../pages/public/Home";
import { SignInPage } from "../pages/SignInPage";

export const publicRoutes = [
    {
        path: '/login',
        element: <SignInPage />,
    },
    // {
    //     path: '/register',
    //     element: <Register />,
    // },
    // {
    //     path: '/verify-email',
    //     element: <VerifyEmail />,
    // },
    // {
    //     path: '/forgot-password',
    //     element: <ForgotPassword />
    // },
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
