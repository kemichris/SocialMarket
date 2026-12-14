import { AiOutlineGlobal } from "react-icons/ai";
import { MdOutlinePriceCheck, MdDashboard } from "react-icons/md";
import { BsLightningChargeFill } from "react-icons/bs";
import { FaWallet, FaCode } from "react-icons/fa";


export function WhyUs() {

    const reasons = [
        {
            icon: <AiOutlineGlobal size={20} />,
            title: 'Global availability',
            description: 'Access country and service options in one place.'
        },
        {
            icon: <MdOutlinePriceCheck size={20} />,
            title: 'Competitive pricing',
            description: 'See the price before you commit.'
        },
        {
            icon: <BsLightningChargeFill size={20} />,
            title: 'Fast message delivery',
            description: 'Find incoming messages in your dashboard.'
        },

        {
            icon: <FaWallet size={20} />,
            title: 'Secure wallet transaction',
            description: 'Keep your purchases and balance together.'
        },
        {
            icon: <MdDashboard size={20} />,
            title: 'Easy-to-use dashboard',
            description: 'Manage numbers, email and activity clearly.'
        },
        {
            icon: <FaCode size={20} />,
            title: 'Developer API access',
            description: 'integrate verification workflows at scale.'
        }
    ]
  return (
    <section className="px-8 md:px-18 py-16">
      <p className="uppercase text-sm font-bold text-green tracking-wider">why Numly</p>
      <h2 className="font-semibold my-2">Built for the way you work</h2>
      <p className="text-muted">
        A dependable workspace for individuals, growing teams and developers.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {
           reasons.map(reason =>(
            <div key={reason.title} className="bg-card p-6 flex items-start gap-2 border border-border rounded-2xl">
                <div className="p-3 rounded bg-sky-100 text-muted">
                    {reason.icon}
                </div>
                <div>
                    <h3 className="font-semibold mb-2">{reason.title}</h3>
                    <p className="text-sm text-muted">{reason.description}</p>
                </div>
            </div>
           ))
        }
      </div>
    </section>
  );
}
