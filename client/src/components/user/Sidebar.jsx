import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { sidebarData } from "./sidebarData";
import { SidebarItem } from "./SidebarItem";
import logo from "../../assets/numly-logo2.png";

import { getUserDashboard } from "../../services/user.service";

import { formatMoney } from "../../utils/formatMoney";

export function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const [walletBalance, setWalletBalance] = useState(0);

  useEffect(() => {
    const fetchWalletBalance = async () => {
      try {
        const response = await getUserDashboard();
        setWalletBalance(Number(response.data.walletBalance));
      } catch (error) {
        console.error("Failed to fetch wallet balance:", error);
      }
    };

    fetchWalletBalance();
  }, []);

  return (
    <aside
      className={`
                w-60 
                bg-sidebar
                fixed 
                left-0 
                top-20
                h-screen 
                overflow-y-auto
                px-4
                py-8
                pb-20
                z-20
                scrollbar-thumb-sky-700
                border-r
                border-muted
                transition-transform 
                duration-300
                ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
                lg:translate-x-0
            `}
    >
      <div className="h-15 flex items-center px-6 ">
        <img src={logo} alt="" className="w-22 h-auto" />
      </div>
<div className="relative mb-6 overflow-hidden rounded-2xl border border-green/20 bg-linear-to-br from-[#1b3029] via-[#1b272d] to-[#17251f] p-4 shadow-lg">

    <div className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full border border-green-light/10" />
    <div className="pointer-events-none absolute -right-4 -top-6 h-24 w-24 rounded-full bg-green/10 blur-2xl" />

    <div className="relative flex items-center justify-between">
        <p className="text-sm font-medium text-gray-300">My Wallet</p>

        <span className="text-xs font-semibold tracking-wider text-green-light">
            NGN
        </span>
    </div>

    <div className="relative mt-6">
        <p className="mb-1 text-xs text-gray-400">Available Balance</p>

        <p className="text-xl font-bold tracking-tight text-white">
            {formatMoney(walletBalance)}
        </p>
    </div>

    <div className="relative mt-5 flex items-center justify-between">
        <div className="h-7 w-10 rounded-md border border-white/20 bg-linear-to-br from-gray-300/40 to-gray-500/20" />

        <Link
            to="/dashboard/deposit"
            className="rounded-lg border border-green-light/30 bg-green-light px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-green"
        >
            + Top up
        </Link>
    </div>
</div>
```

      {sidebarData.map((section) => (
        <div key={section.title} className="mb-8">
          <p className="text-xs text-muted-light mb-4">{section.title}</p>

          {section.links.map((link) => (
            <SidebarItem
              key={link.path}
              link={link}
              setSidebarOpen={setSidebarOpen}
            />
          ))}
        </div>
      ))}
    </aside>
  );
}
