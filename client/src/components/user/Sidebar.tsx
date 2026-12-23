import { sidebarData } from "./sidebarData";
import { SidebarItem } from "./SidebarItem";
import logo from '../../assets/numly-logo2.png'

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export function Sidebar({ sidebarOpen, setSidebarOpen }: SidebarProps) {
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
