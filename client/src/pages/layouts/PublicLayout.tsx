import { Outlet } from 'react-router-dom';

import { Navbar } from '../../components/layouts/Navbar';
import { Footer } from '../../components/layouts/Footer';

// const brand =
//   "font-[Manrope,sans-serif] text-[20px] font-extrabold tracking-[-1px] text-[#202820] whitespace-nowrap";

export function PublicLayout() {
    return (
        <>
            <Navbar />
            <Outlet />
            <Footer />
        </>
    );
}
