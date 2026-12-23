import { MdDashboard } from "react-icons/md";
// import { FaUserFriends, FaStopCircle } from "react-icons/fa";
import { FaMoneyBillTransfer, FaMobileScreen, } from "react-icons/fa6";
import { BsFillDiamondFill } from "react-icons/bs";
export const sidebarData = [
    {
        title: "Account",
        links: [
            {
                name: "Dashboard",
                icon: MdDashboard,
                path: "/dashboard",
            },
            {
                name: "Number History",
                icon: FaMobileScreen,
                path: "/dashboard/number/",
            },
            {
                name: "Buy Number",
                icon: FaMobileScreen,
                path: "/dashboard/number/buy",
            },
            {
                name: "Email History",
                icon: FaMobileScreen,
                path: "/dashboard/email/",
            },
            {
                name: "Email Verification",
                icon: FaMobileScreen,
                path: "/dashboard/email/buy",
            },
        ],
    },
    {
        title: "Finance",
        links: [
            {
                name: "Transactions",
                icon: FaMoneyBillTransfer,
                path: "/dashboard/finance/transactions",
            },
            {
                name: "Top up",
                icon: FaMoneyBillTransfer,
                path: "/admin/finance/wallet/topup",
            },
        ],
    },
    {
        title: "Developers",
        links: [
            {
                name: "Api keys",
                icon: BsFillDiamondFill,
                path: "/dashboard/developer/api",
            },
        ],
    },
    {
        title: "Earn more",
        links: [
            {
                name: "Referrals",
                icon: FaMoneyBillTransfer,
                path: "/dashbord/referrals",
            },
        ],
    },
];
