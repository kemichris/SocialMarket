import { Link } from "react-router-dom";
import { useState } from "react";

import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";

import { Button } from "../common/Button";
// import { MobileMenu } from "./MobileMenu";

import Logo from "../../assets/NumlyVirtual-logo.png"


export function Navbar() {
    // const [activeMenu, setActiveMenu] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);

    // const closeMenu = () => {
    //     setMenuOpen(false);
    // };

    return (
        <>
            <nav className="nav-bar">
                <img src={Logo} alt="Logo" className="logo" />

                {/* Desktop Navigation */}
                <ul className="desktop-nav">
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
                <div className="nav-right">
                    <Link className="nav-login" to="/login">
                        Login
                    </Link>

                    <Button
                        text="Get Started"
                       
                    />
                </div>

                {/* Mobile Menu Button */}
                <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <HiOutlineXMark /> : <HiOutlineBars3 />}
                </button>
            </nav>

            {/* Mobile Menu */}
            {/* <MobileMenu open={menuOpen} onClose={closeMenu} /> */}
        </>
    );
}
