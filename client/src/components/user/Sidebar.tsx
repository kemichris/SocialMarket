import { sidebarData } from "./sidebarData";
import { SidebarItem } from "./SidebarItem";
import logo from '../../assets/numly-logo2.png'

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  balance: string
}

export function Sidebar({ sidebarOpen, setSidebarOpen, balance }: SidebarProps) {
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
      <div className="p-4 rounded-2xl bg-linear-to-r from-card-dark to-green-light flex flex-col gap-1 mb-6">
        <p className="text-sm text-muted-light ">Wallet</p>
        <small className=" text-3xl text-white font-bold ">{balance}</small>
        <button className="bg-green-light text-sm rounded py-1 px-3 text-white w-fit">Top up</button>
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
