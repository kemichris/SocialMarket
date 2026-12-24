import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { sidebarData } from "./sidebarData";
import { SidebarItem } from "./SidebarItem";
import logo from "../../assets/numly-logo2.png";

import { getUserDashboard } from "../../services/user.service";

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
      <div className="h-15 flex items-center px-6  mb-6 ">
        <img src={logo} alt="" className="w-22 h-auto" />
      </div>
      <div className="relative mb-6 flex flex-col gap-2 overflow-hidden rounded-2xl border border-green/25 bg-linear-to-br from-[#1b2730] via-card-dark to-[#17251f] p-4 shadow-[0_12px_28px_rgba(0,0,0,0.22)]">
        <div className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-green/10 blur-2xl" />
        <p className="relative text-xs font-semibold uppercase tracking-[0.14em] text-muted-light">
          Wallet
        </p>
        <small className="relative text-2xl font-extrabold tracking-tight text-primary">
          ₦
          {Number(walletBalance).toLocaleString("en-NG", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </small>
        <Link to='/dashboard/deposit' className="relative mt-1 w-fit rounded-lg border border-green-light/40 bg-green-light px-3 py-1.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-green hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-light focus-visible:ring-offset-2 focus-visible:ring-offset-card-dark">
          Top up
        </Link>
      </div>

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
