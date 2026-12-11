import { Link } from "react-router-dom";

import { Button } from "../common/Button";

export function Hero() {
  return (
    <section className="grid  grid-cols-[1.05fr_.95fr] items-center overflow-hidden px-18 pt-40 pb-15">
      <div className="relative z-2">
        <div className="text-[9px] font-bold tracking-[1.6px] text-muted">
          <span className="mr-2 inline-block h-1.75 w-1.75 rounded-full bg-[#70aa79]" />{" "}
          THE GLOBAL SMS PLATFORM
        </div>
        <h1 className="my-5.75 mb-5.25 font-[Manrope,sans-serif] text-[66px] font-extrabold leading-[.99] tracking-[-4px] text-[#1e2921] max-[900px]:text-[55px] max-[650px]:text-[53px]">
          Numbers that
          <br />
          move <span className="text-green-light">business</span>
          <i className="not-italic text-[#d4a65e]">.</i>
        </h1>
        <p className="max-w-98.75 text-sm leading-[1.85] text-muted">
          Connect with customers everywhere. Get instant access to reliable
          phone numbers and messaging tools built for the way you work.
        </p>
        <div className="mt-6.25 flex items-center gap-6.75">
          <Button text='Start for free' />
          <Link className="text-xs font-bold text-[#354036]" to="/how-it-works">
            See how it works <span className="ml-1.75">→</span>
          </Link>
        </div>
        <div className="mt-9 flex items-center gap-3 text-2.5 leading-[1.7] text-[#727a72]">
          <div className="flex pr-1.25">
            <span className="mr--1.2 grid h-6.75 w-6.75 place-items-center rounded-full border-2 border-white bg-[#e3b99e] text-[9px] font-bold text-white">
              J
            </span>
            <span className="mr--1.2 grid h-6.75 w-6.75 place-items-center rounded-full border-2 border-white bg-[#879aa1] text-[9px] font-bold text-white">
              M
            </span>
            <span className="mr--1.2 grid h-6.75 w-6.75 place-items-center rounded-full border-2 border-white bg-[#aa8168] text-[9px] font-bold text-white">
              A
            </span>
            <span className="mr--1.2 grid h-6.75 w-6.75 place-items-center rounded-full border-2 border-white bg-[#5d8c66] text-[9px] font-bold text-white">
              +
            </span>
          </div>
          <span>
            <b className="text-[#303a31]">Trusted by 12,000+</b>
            <br />
            businesses worldwide
          </span>
          <div className="ml-4.5 flex flex-col border-l border-[#e5e9e5] pl-4.5">
            <b className="text-2.5 tracking-[1px] text-[#d1a555]">★★★★★</b>
            <small className="text-[#778078]">4.9 / 5 rating</small>
          </div>
        </div>
      </div>
      <div className="relative grid h-118 place-items-center max-[650px]:mt-4 max-[650px]:h-97 max-[650px]:scale-90">
        <div className="absolute h-100 w-100 rounded-full bg-[#f1f5ed]" />
        <div className="absolute h-70 w-118.75 rotate-[-25deg] rounded-[50%] border border-[#dde8da]" />
        <div className="absolute h-112.5 w-87.5 rotate-35 rounded-[50%] border border-[#dde8da]" />
        <div className="relative z-1 min-h-85 w-69.5 rotate-[-4deg] rounded-[17px] border border-[#edf0eb] bg-white px-4.25 pb-2.5 pt-5 shadow-[0_25px_70px_#485c4820]">
          <div className="flex items-center gap-2 text-2.75">
            <span className="grid h-5.25 w-5.25 place-items-center rounded-[7px] bg-[#5e9a6a] text-white">
              ✳
            </span>
            <b>Numly Virtual</b>
            <span className="ml-auto text-[19px]">···</span>
          </div>
          <div className="mb-3.25 mt-5.25 text-xl font-bold tracking-[-.5px]">
            Messages{" "}
            <span className="float-right mt-1.75 text-[9px] font-medium text-[#999f99]">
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
              className="flex gap-2.5 border-t border-[#f0f2ee] py-3.75"
            >
              <span
                className={`grid h-6.75 w-6.75 shrink-0 place-items-center rounded-lg text-xs font-bold ${i ? "bg-[#fff1e3] text-[#bd7c3d]" : "bg-[#e7efff] text-[#5478b5]"}`}
              >
                {letter}
              </span>
              <div className="flex-1">
                <b className="text-2.5">{name}</b>
                <small className="float-right text-[8px] text-[#9da49d]">
                  {time}
                </small>
                <p className="mt-1.25 text-[9px] leading-[1.6] text-muted">
                  {body}{" "}
                  <strong className="tracking-[.6px] text-[#273529]">
                    {strong}
                  </strong>
                  {tail}
                </p>
              </div>
            </div>
          ))}
          <div className="flex h-7.5 items-end justify-around border-t border-[#eff1ee] text-sm text-[#a1aaa1]">
            <span>▤</span>
            <span>♧</span>
            <span>⚙</span>
          </div>
        </div>
        <div className="absolute -right-px top-18.25 z-2 flex items-center gap-2.5 rounded-[9px] border border-[#ebefe9] bg-white px-3.25 py-2.75 text-[9px] shadow-[0_10px_35px_#47584518] max-[650px]:right-0">
          <span className="text-xl">🇬🇧</span>
          <span>
            <b className="block text-[#39453a]">United Kingdom</b>
            <small className="mt-1 block text-[8px] text-[#8b938b]">
              +44 20 7946 0128
            </small>
          </span>
          <i className="ml-2 text-[8px] text-[#78b281]">●</i>
        </div>
        <div className="absolute bottom-15.75 -left-0.5 z-2 flex items-center gap-2.5 rounded-[9px] border border-[#ebefe9] bg-white px-3.25 py-2.75 text-[9px] shadow-[0_10px_35px_#47584518]">
          <span className="grid h-5.5 w-5.5 place-items-center rounded-full bg-[#e7f4e9] text-[#559864]">
            ✓
          </span>
          <span>
            <b className="block text-[#39453a]">Message delivered</b>
            <small className="mt-1 block text-[8px] text-[#8b938b]">
              Just now · 0.4 sec
            </small>
          </span>
        </div>
        <div className="absolute bottom-28 right-6.75 text-5.5 text-[#c3a66e]">
          ✳
        </div>
      </div>
    </section>
  );
}
