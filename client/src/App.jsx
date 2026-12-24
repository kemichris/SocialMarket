
import { useEffect } from 'react';
import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './components/common/ScrollToTop';
import { Toaster } from 'react-hot-toast';
import { initializeCsrfToken } from './utils/axios';

function App() {
    useEffect(() => {
        initializeCsrfToken().catch(() => {
            // No existing session. Public pages remain accessible.
        });
    }, []);

    return (
        <>
            <ScrollToTop />
            <Toaster />
            <AppRoutes />
        </>
    );
}

export default App;
