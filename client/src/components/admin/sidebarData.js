import { MdDashboard } from 'react-icons/md';
import { FaUserFriends, FaStopCircle } from 'react-icons/fa';
import { FaArrowUpWideShort, FaWallet, FaMoneyBillTransfer, FaRotateLeft, FaChartBar, FaClock, FaGear, FaGlobe, FaBriefcase, FaRoute, FaTags, FaFileInvoice, FaMobileScreen, } from 'react-icons/fa6';
import { BsFillDiamondFill } from "react-icons/bs";
export const sidebarData = [
    {
        title: 'OVERVIEW',
        links: [
            {
                name: 'Dashboard',
                icon: MdDashboard,
                path: '/admin',
            },
        ],
    },
    {
        title: 'MANAGE',
        links: [
            {
                name: 'Customers',
                icon: FaUserFriends,
                path: '/admin/manage/customers',
            },
            {
                name: 'Orders',
                icon: FaArrowUpWideShort,
                path: '/admin/manage/orders',
            },
            {
                name: 'Rentals',
                icon: FaMobileScreen,
                path: '/admin/manage/rentals',
            },
        ],
    },
    {
        title: 'SUPPLY',
        links: [
            {
                name: 'Providers',
                icon: BsFillDiamondFill,
                path: '/admin/supply/providers',
            },
            {
                name: 'Supplier offers',
                icon: FaFileInvoice,
                path: '/admin/supply/providers/offers',
            },
            {
                name: 'Services',
                icon: FaBriefcase,
                path: '/admin/supply/services',
            },
            {
                name: 'Countries',
                icon: FaGlobe,
                path: '/admin/supply/countries',
            },
            {
                name: 'Catalogue',
                icon: FaRoute,
                path: '/admin/supply/catalogue',
            },
            {
                name: 'Pricing',
                icon: FaTags,
                path: '/admin/supply/pricing',
            },
            {
                name: 'Operators',
                icon: FaStopCircle,
                path: '/admin/supply/operators',
            },
        ],
    },
    {
        title: 'FINANCE & INSIGHTS',
        links: [
            {
                name: 'Transactions',
                icon: FaMoneyBillTransfer,
                path: '/admin/finance/wallet-transactions',
            },
            {
                name: 'Payments',
                icon: FaWallet,
                path: '/admin/finance/payments',
            },
            {
                name: 'Refunds',
                icon: FaRotateLeft,
                path: '/admin/finance/refunds',
            },
            {
                name: 'Reports',
                icon: FaChartBar,
                path: '/admin/finance/reports',
            },
            {
                name: 'Activity logs',
                icon: FaClock,
                path: '/admin/finance/activity-logs',
            },
            {
                name: 'Settings',
                icon: FaGear,
                path: '/admin/settings',
            },
        ],
    },
];
