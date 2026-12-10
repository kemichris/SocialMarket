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
      <section className="grid min-h-[596px] grid-cols-[1.05fr_.95fr] items-center overflow-hidden px-[72px] py-[56px] pb-[60px] max-[900px]:px-[38px] max-[650px]:block max-[650px]:px-[23px] max-[650px]:pb-8 max-[650px]:pt-[49px]">
        <div className="relative z-[2]">
          <div className="text-[9px] font-bold tracking-[1.6px] text-[#6c776c]">
            <span className="mr-2 inline-block h-[7px] w-[7px] rounded-full bg-[#70aa79]" />{" "}
            THE GLOBAL SMS PLATFORM
          </div>
          <h1 className="my-[23px] mb-[21px] font-[Manrope,sans-serif] text-[66px] font-extrabold leading-[.99] tracking-[-4px] text-[#1e2921] max-[900px]:text-[55px] max-[650px]:text-[53px]">
            Numbers that
            <br />
            move <span className="text-[#6da67a]">business</span>
            <i className="not-italic text-[#d4a65e]">.</i>
          </h1>
          <p className="max-w-[395px] text-sm leading-[1.85] text-[#737a73]">
            Connect with customers everywhere. Get instant access to reliable
            phone numbers and messaging tools built for the way you work.
          </p>
          <div className="mt-[25px] flex items-center gap-[27px]">
            <Link
              className="inline-flex items-center gap-4 rounded-[6px] bg-[#1d2820] px-[18px] py-[14px] text-xs font-bold text-white hover:bg-[#344d39]"
              to="/register"
            >
              Start for free <span>↗</span>
            </Link>
            <Link
              className="text-xs font-bold text-[#354036]"
              to="/how-it-works"
            >
              See how it works <span className="ml-[7px]">→</span>
            </Link>
          </div>
          <div className="mt-9 flex items-center gap-3 text-[10px] leading-[1.7] text-[#727a72]">
            <div className="flex pr-[5px]">
              <span className="mr-[-5px] grid h-[27px] w-[27px] place-items-center rounded-full border-2 border-white bg-[#e3b99e] text-[9px] font-bold text-white">
                J
              </span>
              <span className="mr-[-5px] grid h-[27px] w-[27px] place-items-center rounded-full border-2 border-white bg-[#879aa1] text-[9px] font-bold text-white">
                M
              </span>
              <span className="mr-[-5px] grid h-[27px] w-[27px] place-items-center rounded-full border-2 border-white bg-[#aa8168] text-[9px] font-bold text-white">
                A
              </span>
              <span className="mr-[-5px] grid h-[27px] w-[27px] place-items-center rounded-full border-2 border-white bg-[#5d8c66] text-[9px] font-bold text-white">
                +
              </span>
            </div>
            <span>
              <b className="text-[#303a31]">Trusted by 12,000+</b>
              <br />
              businesses worldwide
            </span>
            <div className="ml-[18px] flex flex-col border-l border-[#e5e9e5] pl-[18px]">
              <b className="text-[10px] tracking-[1px] text-[#d1a555]">★★★★★</b>
              <small className="text-[#778078]">4.9 / 5 rating</small>
            </div>
          </div>
        </div>
        <div className="relative grid h-[472px] place-items-center max-[650px]:mt-4 max-[650px]:h-[388px] max-[650px]:scale-90">
          <div className="absolute h-[400px] w-[400px] rounded-full bg-[#f1f5ed]" />
          <div className="absolute h-[280px] w-[475px] rotate-[-25deg] rounded-[50%] border border-[#dde8da]" />
          <div className="absolute h-[450px] w-[350px] rotate-[35deg] rounded-[50%] border border-[#dde8da]" />
          <div className="relative z-[1] min-h-[340px] w-[278px] rotate-[-4deg] rounded-[17px] border border-[#edf0eb] bg-white px-[17px] pb-[10px] pt-5 shadow-[0_25px_70px_#485c4820]">
            <div className="flex items-center gap-2 text-[11px]">
              <span className="grid h-[21px] w-[21px] place-items-center rounded-[7px] bg-[#5e9a6a] text-white">
                ✳
              </span>
              <b>NumlyVirtual</b>
              <span className="ml-auto text-[19px]">···</span>
            </div>
            <div className="mb-[13px] mt-[21px] text-xl font-bold tracking-[-.5px]">
              Messages{" "}
              <span className="float-right mt-[7px] text-[9px] font-medium text-[#999f99]">
                Today
              </span>
            </div>
            {[
              [
                "N",
                "Notion",
                "now",
                "Your verification code is",
                "482 916",
                ". Expires in 10 minutes.",
              ],
              [
                "A",
                "Acme Delivery",
                "2m",
                "Your order is on the way.",
                "Track it here →",
                "",
              ],
            ].map(([letter, name, time, body, strong, tail], i) => (
              <div
                key={name}
                className="flex gap-[10px] border-t border-[#f0f2ee] py-[15px]"
              >
                <span
                  className={`grid h-[27px] w-[27px] shrink-0 place-items-center rounded-lg text-xs font-bold ${i ? "bg-[#fff1e3] text-[#bd7c3d]" : "bg-[#e7efff] text-[#5478b5]"}`}
                >
                  {letter}
                </span>
                <div className="flex-1">
                  <b className="text-[10px]">{name}</b>
                  <small className="float-right text-[8px] text-[#9da49d]">
                    {time}
                  </small>
                  <p className="mt-[5px] text-[9px] leading-[1.6] text-[#737a73]">
                    {body}{" "}
                    <strong className="tracking-[.6px] text-[#273529]">
                      {strong}
                    </strong>
                    {tail}
                  </p>
                </div>
              </div>
            ))}
            <div className="flex h-[30px] items-end justify-around border-t border-[#eff1ee] text-sm text-[#a1aaa1]">
              <span>▤</span>
              <span>♧</span>
              <span>⚙</span>
            </div>
          </div>
          <div className="absolute right-[-1px] top-[73px] z-[2] flex items-center gap-[10px] rounded-[9px] border border-[#ebefe9] bg-white px-[13px] py-[11px] text-[9px] shadow-[0_10px_35px_#47584518] max-[650px]:right-0">
            <span className="text-xl">🇬🇧</span>
            <span>
              <b className="block text-[#39453a]">United Kingdom</b>
              <small className="mt-1 block text-[8px] text-[#8b938b]">
                +44 20 7946 0128
              </small>
            </span>
            <i className="ml-2 text-[8px] text-[#78b281]">●</i>
          </div>
          <div className="absolute bottom-[63px] left-[-2px] z-[2] flex items-center gap-[10px] rounded-[9px] border border-[#ebefe9] bg-white px-[13px] py-[11px] text-[9px] shadow-[0_10px_35px_#47584518]">
            <span className="grid h-[22px] w-[22px] place-items-center rounded-full bg-[#e7f4e9] text-[#559864]">
              ✓
            </span>
            <span>
              <b className="block text-[#39453a]">Message delivered</b>
              <small className="mt-1 block text-[8px] text-[#8b938b]">
                Just now · 0.4 sec
              </small>
            </span>
          </div>
          <div className="absolute bottom-[112px] right-[27px] text-[22px] text-[#c3a66e]">
            ✳
          </div>
        </div>
      </section>
      <section className="flex h-[89px] items-center justify-between border-y border-[#f0f2ef] px-[72px] text-[#929992] max-[900px]:px-[35px] max-[650px]:h-auto max-[650px]:flex-wrap max-[650px]:justify-center max-[650px]:gap-5 max-[650px]:p-[21px]">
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
      <section className="px-[72px] py-[78px] pb-[88px] max-[900px]:px-[35px] max-[650px]:px-[22px] max-[650px]:py-[56px]">
        <div className="text-center">
          <div className="text-[9px] font-bold tracking-[1.6px] text-[#6c776c]">
            WHY NumlyVirtual
          </div>
          <h2 className="mb-2 mt-[14px] font-[Manrope,sans-serif] text-[32px] font-bold tracking-[-1.2px] text-[#263128] max-[650px]:text-[26px]">
            {title === "Home"
              ? "Everything you need to connect."
              : `${title}, made simple.`}
          </h2>
          <p className="text-[13px] text-[#828982]">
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
              <span className="text-[10px] font-bold text-[#65a174]">{n}</span>
              <h3 className="mb-[7px] mt-[17px] font-[Manrope,sans-serif] text-[15px] font-bold">
                {heading}
              </h3>
              <p className="text-[11px] leading-[1.75] text-[#7b837b]">
                {body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
