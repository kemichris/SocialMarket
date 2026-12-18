
import { NavLink } from 'react-router-dom';

interface SidebarItemProps {
    link: {
        name: string;
        path: string;
        icon: React.ElementType;
    };
    setSidebarOpen: (open: boolean) => void;
}

export function SidebarItem({ link, setSidebarOpen }: SidebarItemProps) {
    const Icon = link.icon;

    const handleClick = () => {
        if (window.innerWidth < 1024) {
            setSidebarOpen(false);
        }
    };

    return (
        <NavLink
            to={link.path}
            end={link.path === '/admin'}
            onClick={handleClick}
            className={({ isActive }) => `
                flex
                items-center
                gap-4
                px-4
                py-3
                rounded-xl
                mb-2
                transition-all
                ${isActive ? 'bg-blue-dark text-blue-bright' : 'text-blue-light hover:bg-hover-2 hover:text-hover-text'}
            `}
        >
            <Icon size={20} />
            <span className='text-sm'>{link.name}</span>
        </NavLink>
    );
}
