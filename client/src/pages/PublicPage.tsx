import { Link } from "react-router-dom";

const features = [
  [
    "01",
    "Instant access",
    "Get verified numbers in seconds and start receiving messages right away.",
  ],
  [
    "02",
    "Global coverage",
    "Reach customers in 180+ countries with reliable local numbers.",
  ],
  [
    "03",
    "Built for scale",
    "Simple APIs and flexible tools that grow with your business.",
  ],
];

export function PublicPage({ title = 'Home' }: { title?: string } = {}) {
  return (
    <div className="mx-auto max-w-[1240px]">
    
      <section className="flex h-[89px] items-center justify-between border-y border-[#f0f2ef] px-[72px] text-[#929992] max-[900px]:px-[35px] max-[650px]:h-auto max-[650px]:flex-wrap max-[650px]:justify-center max-[650px]:gap-5 max-[650px]:p-5.25">
        <span className="text-[8px] font-bold tracking-[1.4px] max-[650px]:w-full max-[650px]:text-center">
          POWERING TEAMS AT
        </span>
        <b className="font-[Manrope,sans-serif] text-base text-[#8f9890]">
          ◉ vertex
        </b>
        <b className="font-[Manrope,sans-serif] text-base text-[#8f9890]">
          ◈ layers
        </b>
        <b className="font-[Manrope,sans-serif] text-base text-[#8f9890]">
          ✳ circooles
        </b>
        <b className="font-[Manrope,sans-serif] text-base text-[#8f9890]">
          ▱ catalog
        </b>
        <b className="font-[Manrope,sans-serif] text-base text-[#8f9890]">
          ✣ sisyphus
        </b>
      </section>
      <section className="px-[72px] py-[78px] pb-[88px] max-[900px]:px-[35px] max-[650px]:px-5.5 max-[650px]:py-[56px]">
        <div className="text-center">
          <div className="text-[9px] font-bold tracking-[1.6px] text-[#6c776c]">
            WHY NumlyVirtual
          </div>
          <h2 className="mb-2 mt-[14px] font-[Manrope,sans-serif] text-[32px] font-bold tracking-[-1.2px] text-[#263128] max-[650px]:text-[26px]">
            {title === "Home"
              ? "Everything you need to connect."
              : `${title}, made simple.`}
          </h2>
          <p className="text-3.25 text-[#828982]">
            One platform for global numbers, verification, and business
            messaging.
          </p>
        </div>
        <div className="mt-[35px] grid grid-cols-3 gap-[17px] max-[650px]:grid-cols-1">
          {features.map(([n, heading, body]) => (
            <article
              className="rounded-[9px] border border-[#ebefea] p-[23px]"
              key={n}
            >
              <span className="text-2.5 font-bold text-[#65a174]">{n}</span>
              <h3 className="mb-[7px] mt-[17px] font-[Manrope,sans-serif] text-[15px] font-bold">
                {heading}
              </h3>
              <p className="text-2.75 leading-[1.75] text-[#7b837b]">
                {body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
