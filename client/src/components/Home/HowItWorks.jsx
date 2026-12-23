import { FaCopy, FaCheck, FaWhatsapp } from "react-icons/fa";
const steps = [
    {
        number: "1",
        title: "PICK",
        color: "text-lime-400",
        badge: "bg-lime-400",
        description: "Search live inventory across every region. The cheapest in-stock number is selected automatically.",
    },
    {
        number: "2",
        title: "PROVISION",
        color: "text-emerald-400",
        badge: "bg-emerald-400",
        description: "A fresh number is reserved exclusively for you. Wallet is debited at allocation, refunded if no code arrives.",
    },
    {
        number: "3",
        title: "PASTE",
        color: "text-sky-400",
        badge: "bg-sky-400",
        description: "Your rented number works with any service that sends SMS codes — even ones not listed.",
    },
    {
        number: "4",
        title: "RECEIVE",
        color: "text-cyan-400",
        badge: "bg-cyan-400",
        description: "Codes typically land in under 5 seconds. No polling — our webhook pushes instantly to your dashboard or API.",
    },
];
export default function HowItWorks() {
    return (<section className=" bg-bg-dark py-20 text-white px-8 md:px-18">
      <p className="uppercase text-sm font-bold text-green-light tracking-wide">How Numly works</p>
      <h2 className="font-semibold my-2 text-card">From selection to verification</h2>
      <p className="text-muted">
       Four straightforward steps, whether you need a number or an email address.
      </p>
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 xl:grid-cols-4 xl:gap-7 mt-8">
        {/* STEP 1 */}
        <div>
          <p className="mb-4 font-semibold text-sm text-center">Step 1</p>
          <div className="rounded-2xl border border-slate-700/60 bg-card p-5 shadow-xl">
            <p className="mb-4 text-xs font-medium tracking-widest text-slate-500">
              SERVICE
            </p>

            <div className="flex items-center justify-between rounded-xl border border-slate-600 bg-bg-dark p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-500 text-xl">
                  <FaWhatsapp size={22}/>
                </span>
                <span className="font-medium">WhatsApp</span>
              </div>
              <span className="text-sm font-semibold text-green">₦1,560</span>
            </div>

            <p className="mb-3 mt-5 text-xs tracking-widest text-slate-500">
              COUNTRY
            </p>

            <div className="flex items-center justify-between rounded-xl border border-slate-600 bg-bg-dark p-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🇺🇸</span>
                <span className="text-sm font-medium">United States</span>
              </div>
              <span className="text-xs text-slate-400">+1 · in stock</span>
            </div>

            <button className="w-full mt-4 inline-flex items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-bold transition hover:-translate-y-px bg-black hover:bg-hover text-white">
              Rent now
            </button>
          </div>

          <StepDescription>{steps[0].description}</StepDescription>
        </div>

        {/* STEP 2 */}
        <div>
          <p className="mb-4 font-semibold text-sm text-center">Step 2</p>
          <div className="rounded-2xl border border-slate-700/60 bg-card p-5 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <span className="flex items-center gap-2 rounded-md border border-yellow-500/30 bg-yellow-500/10 px-2.5 py-1 text-xs text-yellow-300">
                <span className="h-2 w-2 rounded-full bg-yellow-400"/>
                pending
              </span>
              <span className="font-mono text-xs text-slate-500">
                #NUM-0004893
              </span>
            </div>

            <p className="mb-3 text-xs tracking-widest text-slate-500">
              YOUR NUMBER
            </p>

            <div className="flex items-center justify-between rounded-xl border border-dashed border-emerald-500/50 bg-emerald-500/5 p-2">
              <span className="font-mono text-lg font-semibold tracking-wide text-black">
                +1 415 555 ••••
              </span>
              <button className="rounded-lg border border-slate-700 p-2 text-slate-400 hover:text-white">
                <FaCopy size={15}/>
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-700 bg-bg-dark p-3">
                <p className="text-xs text-slate-500">Allocated</p>
                <p className="font-mono font-medium">2.4s</p>
              </div>
              <div className="rounded-lg border border-slate-700 bg-bg-dark p-3">
                <p className="text-xs text-slate-500">Expires in</p>
                <p className="font-mono font-medium">20:00</p>
              </div>
            </div>
          </div>

          <StepDescription>{steps[1].description}</StepDescription>
        </div>

        {/* STEP 3 */}
        <div>
          <p className="mb-4 font-semibold text-sm text-center">Step 3</p>
          <div className="rounded-2xl border border-slate-700/60 bg-card p-5 shadow-xl">
            <div className="rounded-xl bg-white p-5 text-slate-900">
              <p className="text-xs font-semibold tracking-wider text-slate-500">
                SIGN UP TO TARGETAPP
              </p>

              <h3 className="mt-2 text-lg font-bold">Enter your phone</h3>

              <div className="mt-4 flex items-center gap-2 rounded-lg border-2 border-emerald-400 bg-emerald-50/50 p-3 ring-4 ring-emerald-100">
                <span className="text-xl">🇺🇸</span>
                <span className="text-sm font-semibold">+1 415 555 0181</span>
                <span className="h-5 w-0.5 animate-pulse bg-emerald-500"/>
              </div>

              <button className="mt-4 w-full rounded-lg bg-bg-dark py-3 font-semibold text-white">
                Send SMS code
              </button>
            </div>

            <div className="mt-5 flex items-start gap-3 text-sm leading-6 text-slate-400">
              <FaCheck size={17} className="mt-1 shrink-0 text-emerald-400"/>
              <p>
                Copy → paste → confirm. We never see what app you used it on.
              </p>
            </div>
          </div>

          <StepDescription>{steps[2].description}</StepDescription>
        </div>

        {/* STEP 4 */}
        <div>
          <p className="mb-4 font-semibold text-sm text-center">Step 4</p>
          <div className="rounded-2xl border border-slate-700/60 bg-card p-5 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <span className="flex items-center gap-2 rounded-md border border-lime-500/30 bg-lime-500/10 px-2.5 py-1 text-xs text-green">
                <span className="h-2 w-2 rounded-full bg-green"/>
                received
              </span>
              <span className="font-mono text-xs text-slate-500">
                3.2s after request
              </span>
            </div>

            <p className="mb-3 text-xs tracking-widest text-slate-500">
              SMS CODE
            </p>

            <div className="flex items-center justify-between rounded-xl border border-dashed border-emerald-500/50 bg-emerald-500/5 p-2">
              <span className="font-mono text-lg font-semibold tracking-wide text-black">
                748 219
              </span>
              <button className="rounded-lg border border-slate-700 p-2 text-slate-400 hover:text-white">
                <FaCopy size={15}/>
              </button>
            </div>

            <div className="mt-4 rounded-lg border border-slate-700 bg-bg-dark p-4 text-sm leading-6 text-slate-300">
              "Your TargetApp code is <strong>748219</strong>. Don't share it."
            </div>
          </div>

          <StepDescription>{steps[3].description}</StepDescription>
        </div>
      </div>
    </section>);
}
function StepDescription({ children }) {
    return <p className="mt-5 text-sm leading-7 text-slate-400">{children}</p>;
}
