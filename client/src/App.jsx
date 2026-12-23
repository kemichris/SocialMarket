import { useEffect, useState } from 'react';
import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './components/common/ScrollToTop';
import { Toaster } from 'react-hot-toast';
import { initializeCsrfToken } from './utils/axios';
function App() {
    const [csrfReady, setCsrfReady] = useState(false);
    useEffect(() => {
        const initialize = async () => {
            try {
                await initializeCsrfToken();
            }
            catch {
                // No valid existing session or bootstrap request failed.
                // The user can still access public routes and log in.
            }
            finally {
                setCsrfReady(true);
            }
        };
        initialize();
    }, []);
    if (!csrfReady)
        return null;
    return (<>
      <ScrollToTop />
      <Toaster />
      <AppRoutes />
    </>);
}
export default App;
