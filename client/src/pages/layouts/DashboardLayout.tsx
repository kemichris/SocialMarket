import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import { Sidebar } from '../../components/user/Sidebar';
import { Header } from '../../components/user/Header';


export function DashboardLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const username = localStorage.getItem('username');
   
    return (
        <div className="min-h-screen bg-[#0D1018]">
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <main className='pb-6 pt-25 lg:ml-50 lg:pl-14 px-8 bg-[#0D1018] '>
                <Header username={username ?? 'User'}  sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

                <Outlet />
            </main>
        </div>
    );
}