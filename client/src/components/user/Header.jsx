
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

import { setCsrfToken } from '../../utils/axios';
import { logout } from '../../services/auth.service';

import { FaUser } from 'react-icons/fa';
import {
    HiOutlineBars3,
    HiOutlineXMark,
    HiOutlineQuestionMarkCircle,
    HiOutlineArrowRightOnRectangle,
} from 'react-icons/hi2';

export function Header({ username, sidebarOpen, setSidebarOpen }) {
    const [profileOpen, setProfileOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const navigate = useNavigate();

    const handleLogout = async () => {
        if (loggingOut) return;

        setLoggingOut(true);

        try {
            await logout();
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const message = error.response?.data?.message;
                toast.error(message || 'Logout request failed. Logging out locally.');
            } else {
                toast.error('Something went wrong. Logging out locally.');
            }
        } finally {
            setProfileOpen(false);
            setCsrfToken(null);
            navigate('/login', { replace: true });
        }
    };

    return (
        <header className="fixed top-0 right-0 z-50 flex h-20 w-full items-center justify-between border-b border-blue-dark bg-head px-6 py-4">
            <button
                type="button"
                className="rounded-md p-2 text-muted-light lg:hidden"
                onClick={() => setSidebarOpen(!sidebarOpen)}
            >
                {sidebarOpen ? (
                    <HiOutlineXMark size={24} />
                ) : (
                    <HiOutlineBars3 size={24} />
                )}
            </button>

            <div>
                <p className="text-sm text-primary">
                    Welcome back, <span className="text-lg">{username}</span>
                </p>
            </div>

            <div className="flex items-center gap-3">
                <div className="relative">
                    <button
                        type="button"
                        onClick={() => setProfileOpen((previous) => !previous)}
                        className="rounded-lg p-2 transition hover:bg-hover-2"
                    >
                        <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-muted-light bg-transparent">
                            <FaUser className="text-green" />
                        </div>
                    </button>

                    {profileOpen && (
                        <div className="absolute right-0 top-13 z-999 w-62 overflow-hidden rounded-2xl border border-border-dark bg-card-dark shadow-2xl">
                            <div className="px-5 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-amber-50 bg-primary">
                                        <FaUser className="text-green" />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold text-primary">
                                            {username}
                                        </p>
                                        <p className="text-xs text-muted">Account</p>
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-border-dark py-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setProfileOpen(false);
                                        navigate('/admin/settings/password');
                                    }}
                                    className="flex w-full items-center gap-4 px-5 py-2 text-left text-sm text-text transition hover:bg-red-500/10"
                                >
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-muted">
                                        <HiOutlineQuestionMarkCircle size={21} />
                                    </span>

                                    <span className="font-medium text-muted">
                                        Change Password
                                    </span>
                                </button>
                            </div>

                            <div className="border-t border-border-dark px-4 py-3">
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    disabled={loggingOut}
                                    className="flex w-full items-center gap-4 rounded-xl px-3 py-3 text-left text-sm text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10">
                                        <HiOutlineArrowRightOnRectangle size={15} />
                                    </span>

                                    <span className="font-semibold">
                                        {loggingOut ? 'Signing out...' : 'Sign out'}
                                    </span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
