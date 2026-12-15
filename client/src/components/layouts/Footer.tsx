import { Link } from "react-router-dom";

import Logo from "../../assets/NumlyVirtual-logo.png";

export function Footer() {
  // const className = 'flex items-center gap-2 text-muted-light'
  const linkClass = "text-muted hover:text-muted-light text-sm";
  return (
    <footer className=" pt-8 pb-6 px-8 border-t border-border bg-bg-dark">
      <div className="flex flex-col gap-8 md:flex-row md:justify-between pb-12 border-b border-muted">
        <div className="grid">
          <img src={Logo} alt="Logo" className="w-36 invert" />
          <p className="text-muted-light text-sm">
            Virtual numbers and temporary email, <br /> together in one simple
            workspace.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-sm mb-2 text-green">Product</h3>
          <ul className="grid gap-2">
            <li className={`${linkClass}`}>
              <Link to="/about">About</Link>
            </li>
            <li className={`${linkClass}`}>
              <Link to="/pricing">Pricing</Link>
            </li>
            <li className={`${linkClass}`}>
              <Link to="/api">API</Link>
            </li>
            <li className={`${linkClass}`}>
              <Link to="/dashboard">Dashboard</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-sm mb-2 text-green">Support</h3>
          <ul className="grid gap-2">
            <li className={`${linkClass}`}>
              <Link to="/contact">Contact</Link>
            </li>
            <li className={`${linkClass}`}>
              <Link to="/faq">FAQs</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-sm mb-2 text-green">Legal</h3>
          <ul className="grid gap-2">
            <li className={`${linkClass}`}>
              <Link to="/terms">Terms of service</Link>
            </li>
            <li className={`${linkClass}`}>
              <Link to="/privacy">Privacy policy</Link>
            </li>
            <li className={`${linkClass}`}>
              <Link to="/refund">Refund policy</Link>
            </li>
          </ul>
        </div>
      </div>
      <p className="text-center text-xs text-muted mt-4">
        Numly Virtual © {new Date().getFullYear()} | All Rights Reserved
      </p>
    </footer>
  );
}
