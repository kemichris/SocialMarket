import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
export function QuickActions() {
    const cl = 'text-xs flex items-center gap-2 py-2 px-3 text-blue-light border border-border-dark transition-all duration-300 hover:scale-[.9]';
    return (<section className="mt-12">
            <h3 className="text-lg text-primary mb-4 ">Quick Actions</h3>
            <div className="flex gap-3 items-start flex-wrap">
                <Link className={`${cl}`} to='/dashboard/deposit'>Top up <FaArrowRight /> </Link>
                <Link className={`${cl}`} to='/dashboard/buy'>Buy Number <FaArrowRight /> </Link>
                <Link className={`${cl}`} to='/deposit'>My Numbers <FaArrowRight /> </Link>
            </div>
        </section>);
}
