import { Link } from "react-router-dom";
import { Button } from "../common/Button";

const navigation = [
  { label: "Catalog", id: "catalog" },
  { label: "Pricing", id: "pricing" },
  { label: "Contact", id: "contact" },
  { label: "Developers", id: "developers" },
];

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Mobile Menu */}
      <div
        id="mobile-navigation"
        className={`fixed w-[90%] top-22 left-1/2 -translate-x-1/2 z-40 rounded-xl border border-border bg-background/97 py-3 shadow-2xl shadow-black/50 transition-all duration-300 ease-in-out md:hidden ${open ? "translate-y-0 opacity-100" : "-translate-y-3 pointer-events-none opacity-0"}`}
      >
        <div className="flex h-full flex-col px-6 py-4">
          <ul className="flex flex-col gap-6 text-muted">
            {navigation.map(({ label, id }) => (
              <li key={id}>
                <Link
                  to={id}
                  onClick={onClose}
                  className="text-lg transition-color text-black hover:text-hover"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Button text="Get Started" to="/register" />
          </div>
        </div>
      </div>
    </>
  );
}
