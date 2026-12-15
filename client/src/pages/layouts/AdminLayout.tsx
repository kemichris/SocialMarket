import { Link, NavLink, Outlet } from "react-router-dom";

const groups: [string, [string, string, string][]][] = [
  ["OVERVIEW", [["", "◫", "Dashboard"]]],
  [
    "MANAGE",
    [
      ["customers", "♙", "Customers"],
      ["orders", "↗", "Orders"],
      ["rentals", "▣", "Rentals"],
    ],
  ],
  [
    "SUPPLY",
    [
      ["providers", "◈", "Providers"],
      ["supplier-offers", "▤", "Supplier offers"],
      ["pricing", "＄", "Pricing"],
      ["routing", "⇄", "Supplier routing"],
      ["countries", "◎", "Countries"],
      ["services", "✳", "Services"],
      ["operators", "◉", "Operators"],
    ],
  ],
  [
    "FINANCE & INSIGHTS",
    [
      ["wallet-transactions", "↕", "Transactions"],
      ["payments", "▣", "Payments"],
      ["refunds", "↩", "Refunds"],
      ["reports", "▥", "Reports"],
      ["activity-logs", "◷", "Activity logs"],
      ["settings", "⚙", "Settings"],
    ],
  ],
];

export function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-[#f8faf8] text-[#28332a]">
      <aside className="fixed inset-y-0 left-0 z-[5] flex w-[245px] flex-col overflow-auto border-r border-[#334136] bg-[#202c22] px-[15px] pb-[14px] pt-[25px] text-[#d5ded4]">
        <Link
          className="px-2.75 pb-[29px] font-[Manrope,sans-serif] text-xl font-extrabold tracking-[-1px] text-white"
          to="/"
        >
          social<span className="text-[#9fc7a0]">market</span>
          <em className="ml-2 rounded-[3px] bg-[#354739] px-[6px] py-1 align-middle text-[8px] font-bold not-italic tracking-[1px] text-[#c7d6c4]">
            ADMIN
          </em>
        </Link>
        {groups.map(([group, groupLinks]) => (
          <div className="mb-[19px]" key={group}>
            <div className="px-2.75 pb-2.75 pt-1 text-[9px] font-bold tracking-[1.2px] text-[#91a091]">
              {group}
            </div>
            <nav className="grid gap-[3px]">
              {groupLinks.map(([path, icon, label]) => (
                <NavLink
                  key={label}
                  end={!path}
                  to={`/admin/${path}`}
                  className={({ isActive }) =>
                    `flex h-[38px] items-center gap-3 rounded-1.25 px-2.75 text-xs font-medium text-[#bac5ba] hover:bg-[#2c3c2e] hover:text-white ${isActive ? "bg-[#3c6844] text-white" : ""}`
                  }
                >
                  <span className="w-4 text-center text-[15px]">{icon}</span>
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>
        ))}
        <div className="mt-auto">
          <Link
            className="flex items-center gap-[9px] border-t border-[#39473b] px-1 pb-[2px] pt-3.25 text-white"
            to="/"
          >
            <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#93ad91] text-[9px] font-bold text-[#283d2a]">
              AD
            </span>
            <span>
              <b className="block text-2.5">Admin Demo</b>
              <small className="mt-[3px] block text-[9px] text-[#abb7aa]">
                Administrator
              </small>
            </span>
          </Link>
        </div>
      </aside>
      <section className="ml-[245px] w-[calc(100%-245px)] min-w-0 max-[900px]:ml-[215px] max-[900px]:w-[calc(100%-215px)] max-[650px]:ml-0 max-[650px]:w-full">
        <header className="flex h-[62px] items-center justify-between border-b border-[#e9ede8] bg-white px-[34px] max-[650px]:px-[15px]">
          <span className="text-2.5 text-[#929a92]">
            <b className="font-semibold text-[#465047]">Administration</b>
            <span className="px-2.5 text-[#c2c8c1]">/</span> Operations
          </span>
          <div className="flex items-center gap-[17px] max-[650px]:gap-2.5">
            <span className="text-[8px] font-bold tracking-[.7px] text-[#679b6e] max-[650px]:hidden">
              ● LIVE ENVIRONMENT
            </span>
            <button
              className="relative border-0 bg-transparent text-[17px] text-[#6d776d]"
              aria-label="Notifications"
            >
              ♧
              <i className="absolute right-0 top-0 h-1.25 w-1.25 rounded-full bg-[#da8c71]" />
            </button>
            <span className="grid h-6.75 w-6.75 place-items-center rounded-full bg-[#93ad91] text-[9px] font-bold text-[#283d2a]">
              AD
            </span>
          </div>
        </header>
        <main className="mx-auto max-w-[1400px] p-[34px] max-[900px]:p-[25px] max-[650px]:p-[24px_16px]">
          <Outlet />
        </main>
      </section>
    </div>
  );
}
