import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'

const links = [['', '◫', 'Overview'], ['buy', '＋', 'Buy a number'], ['rentals', '▣', 'Rentals'], ['inbox', '▤', 'Inbox'], ['orders', '↗', 'Orders'], ['wallet', '◉', 'Wallet'], ['transactions', '↕', 'Transactions'], ['api-keys', '⌘', 'API keys'], ['settings', '⚙', 'Settings'], ['support', '?', 'Support']]
const activeLink = 'bg-[#edf5ee] text-[#4a8858] font-bold'

export function DashboardLayout() {
  const [open, setOpen] = useState(false)
  return <div className="flex min-h-screen bg-[#f8faf8] text-[#28332a]">
    <aside className={`fixed inset-y-0 left-0 z-[5] flex w-[245px] flex-col border-r border-[#e9ede8] bg-white px-[15px] pb-[14px] pt-[25px] transition-transform max-[900px]:w-[215px] max-[650px]:w-[255px] max-[650px]:-translate-x-full max-[650px]:shadow-[10px_0_35px_#26332618] ${open ? 'max-[650px]:translate-x-0' : ''}`}>
      <Link className="px-[11px] pb-[29px] font-[Manrope,sans-serif] text-xl font-extrabold tracking-[-1px] text-[#202820]" to="/">social<span className="text-[#559369]">market</span></Link>
      <div className="px-[11px] pb-[11px] pt-1 text-[9px] font-bold tracking-[1.2px] text-[#a0a8a0]">WORKSPACE</div>
      <nav className="grid gap-[3px]">{links.map(([path, icon, label]) => <NavLink key={label} end={!path} to={`/app/${path}`} onClick={() => setOpen(false)} className={({ isActive }) => `flex h-[38px] items-center gap-3 rounded-[5px] px-[11px] text-xs font-medium text-[#6d776d] hover:bg-[#f7f9f6] hover:text-[#3d764d] ${isActive ? activeLink : ''}`}><span className="w-4 text-center text-[15px]">{icon}</span>{label}</NavLink>)}</nav>
      <div className="mt-auto">
        <div className="m-[10px_2px_13px] grid gap-[6px] rounded-[7px] border border-[#edf0e9] bg-[#f6f8f4] p-[14px]"><b className="text-[11px]">Need a hand?</b><span className="text-[9px] text-[#818981]">Our team is here to help.</span><Link className="mt-[3px] text-[9px] font-bold text-[#52885d]" to="/app/support">Visit support →</Link></div>
        <button className="flex w-full items-center gap-[9px] border-t border-[#eff1ee] bg-white px-1 pb-[2px] pt-[13px] text-left text-[#343e35]" onClick={() => { localStorage.removeItem('NumlyVirtual-role'); location.assign('/') }}><span className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-full bg-[#e4c7b6] text-[9px] font-bold text-[#714d3b]">JD</span><span><b className="block text-[10px]">Jordan Davis</b><small className="mt-[3px] block text-[9px] text-[#899089]">Personal workspace</small></span><span className="ml-auto text-lg text-[#879087]">···</span></button>
      </div>
    </aside>
    <section className="ml-[245px] w-[calc(100%-245px)] min-w-0 max-[900px]:ml-[215px] max-[900px]:w-[calc(100%-215px)] max-[650px]:ml-0 max-[650px]:w-full">
      <header className="flex h-[62px] items-center justify-between border-b border-[#e9ede8] bg-white px-[34px] max-[650px]:h-[57px] max-[650px]:px-[17px]"><button className="hidden border-0 bg-transparent max-[650px]:block" onClick={() => setOpen(!open)}>☰</button><span className="text-[10px] text-[#929a92] max-[650px]:mr-auto max-[650px]:ml-[13px]">Workspace <span className="px-[10px] text-[#c2c8c1]">/</span> <b className="font-semibold text-[#465047]">Dashboard</b></span><div className="flex items-center gap-[17px] max-[650px]:gap-[10px]"><button className="relative border-0 bg-transparent text-[17px] text-[#6d776d]" aria-label="Notifications">♧<i className="absolute right-0 top-0 h-[5px] w-[5px] rounded-full bg-[#da8c71]" /></button><span className="grid h-[27px] w-[27px] place-items-center rounded-full bg-[#e4c7b6] text-[9px] font-bold text-[#714d3b]">JD</span></div></header>
      <main className="mx-auto max-w-[1400px] p-[34px] max-[900px]:p-[25px] max-[650px]:p-[24px_16px]"><Outlet /></main>
    </section>
  </div>
}
