import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-310 items-center justify-between border-t border-[#eef0ed] px-18 py-6.5 text-[10px] text-[#858c85] max-[650px]:flex-wrap max-[650px]:gap-3 max-[650px]:p-5.75">
      <Link className={`text-4 font-[Manrope,sans-serif] text-[20px] font-extrabold tracking-[-1px] text-[#202820] whitespace-nowrap`} to="/">
        social<span className="text-green">market</span>
      </Link>
      <span className="max-[650px]:order-3 max-[650px]:w-full">
        Messaging infrastructure for teams that move fast.
      </span>
      <span>© {new Date().getFullYear()} SocialMarket</span>
    </footer>
  );
}
