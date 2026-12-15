import { Link } from "react-router-dom";

import { GoArrowUpRight } from "react-icons/go";

export function Button({ text, to }: { text: string, to: string }) {
  return (
    <Link to={to} className="inline-flex items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-bold transition hover:-translate-y-px bg-black hover:bg-hover text-white">
      {text}
      <GoArrowUpRight />
    </Link>
  );
}
