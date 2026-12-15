import { Link } from "react-router-dom";
import { useState } from "react";

import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";

import { Button } from "../common/Button";
import { MobileMenu } from "./MobileMenu";

import Logo from "../../assets/NumlyVirtual-logo.png";

export function Navbar() {
  // const [activeMenu, setActiveMenu] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
      setMenuOpen(false);
  };

  return (
    <>
      <nav className="flex items-center justify-between fixed w-[90%] top-4 left-1/2 -translate-x-1/2 px-6 rounded-2xl shadow-lg shadow-black/22 bg-background/50 backdrop-blur-lg z-50">
        <img src={Logo} alt="Logo" className="w-36 h-auto" />

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-4 md:items-center text-sm py-2">
          <li>
            <Link to="/catalog">Catalog</Link>
          </li>

          <li>
            <Link to="/pricing">Pricing</Link>
          </li>

          <li>
            <Link to="/contact">Contact</Link>
          </li>
          <li>
            <Link to="/developers">Developers</Link>
          </li>
        </ul>

        {/* Desktop Right */}
        <div className="hidden md:flex gap-4 md:items-center">
          <Link className="nav-login" to="/login">
            Login
          </Link>

          <Button text="Get Started" to="/register" />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="rounded-md p-2 text-text lg:hidden md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <HiOutlineXMark size={25} /> : <HiOutlineBars3 size={25} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
