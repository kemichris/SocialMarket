import { GoArrowUpRight } from "react-icons/go";


export function Button({text}: { text: string }) {
    return (
        <button className="inline-flex items-center justify-center gap-4 rounded-md border-0 px-4.25 py-3 text-xs font-bold transition hover:-translate-y-px">
            {text}
            <GoArrowUpRight />
        </button>
    )
}
