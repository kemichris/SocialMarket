import { Link } from "react-router-dom";
export function NotFoundPage() {
  return (
    <div className="px-5 py-25 text-center">
      <span className="font-[Manrope,sans-serif] text-[65px] font-extrabold text-[#70a77a]">
        404
      </span>
      <h1 className="font-[Manrope,sans-serif] text-[29px] font-bold">
        Page not found
      </h1>
      <p className="mb-6.25 text-3.25 text-[#7e877e]">
        We couldn't find the page you're looking for.
      </p>
      <Link
        className="rounded-md bg-[#1d2820] px-4.25 py-3 text-xs font-bold text-white"
        to="/"
      >
        Back to home →
      </Link>
    </div>
  );
}
