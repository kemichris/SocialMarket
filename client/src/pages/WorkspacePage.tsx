import { Link } from "react-router-dom";

const metrics = [
  ["ACTIVE NUMBERS", "24", "↗ 12% this month"],
  ["MESSAGES RECEIVED", "1,284", "↗ 8.2% this week"],
  ["ACCOUNT BALANCE", "$248.50", "+ Add funds"],
];
const messages = [
  [
    "Notion",
    "+44 20 7946 0128",
    "Your verification code is 482 916",
    "2 min ago",
  ],
  [
    "WhatsApp",
    "+1 415 555 0192",
    "Your WhatsApp code is 109-482",
    "18 min ago",
  ],
  ["Acme Delivery", "+49 30 9018 2456", "Your order is on the way", "1 hr ago"],
];

export function WorkspacePage({
  title,
  admin = false,
}: {
  title: string;
  admin?: boolean;
}) {
  return (
    <div>
      <div className="mb-6 flex items-end justify-between max-[650px]:flex-col max-[650px]:items-start max-[650px]:gap-[14px]">
        <div>
          <div className="text-[9px] font-bold tracking-[1.6px] text-[#6c776c]">
            {admin ? "OPERATIONS" : "YOUR WORKSPACE"}
          </div>
          <h1 className="my-[9px] mb-[5px] font-[Manrope,sans-serif] text-[25px] font-bold tracking-[-.7px] text-[#29342b]">
            {title}
          </h1>
          <p className="text-[11px] text-[#858d85]">
            {admin
              ? "Monitor and manage your NumlyVirtual platform."
              : "Here's what's happening with your account today."}
          </p>
        </div>
        <div className="flex gap-[9px] max-[650px]:w-full">
          <button className="rounded border border-[#e5e9e4] bg-white px-[13px] py-[10px] text-[10px] text-[#39443b]">
            Last 30 days⌄
          </button>
          <Link
            className="ml-auto rounded bg-[#1d2820] px-[13px] py-[10px] text-[10px] font-bold text-white"
            to={admin ? "/admin/providers" : "/app/buy"}
          >
            {admin ? "Add provider" : "＋ Buy a number"}
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-[14px] max-[650px]:grid-cols-1 max-[650px]:gap-[9px]">
        {metrics.map(([label, value, change]) => (
          <article
            className="min-h-[105px] rounded-[7px] border border-[#e9ede8] bg-white p-[17px] max-[650px]:min-h-[85px]"
            key={label}
          >
            <div className="text-[9px] font-bold tracking-[.8px] text-[#858d85]">
              {label}
            </div>
            <strong className="my-2 block font-[Manrope,sans-serif] text-[25px] font-bold tracking-[-.8px] text-[#2f3b31] max-[650px]:my-1 max-[650px]:text-[22px]">
              {admin && label === "ACTIVE NUMBERS" ? "1,842" : value}
            </strong>
            <span className="text-[9px] text-[#5c986a]">{change}</span>
          </article>
        ))}
      </div>
      <div className="mt-[14px] grid grid-cols-[minmax(0,1.7fr)_minmax(260px,1fr)] gap-[14px] max-[900px]:grid-cols-1 max-[650px]:mt-[10px] max-[650px]:gap-[10px]">
        <section className="rounded-[7px] border border-[#e9ede8] bg-white p-[17px] max-[650px]:p-[13px]">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="mb-[5px] font-[Manrope,sans-serif] text-[13px] font-bold text-[#354036]">
                Message activity
              </h2>
              <p className="text-[11px] text-[#858d85]">
                Messages received over the last 7 days
              </p>
            </div>
            <button className="rounded border border-[#eaede9] bg-white px-[9px] py-[7px] text-[9px] text-[#6f786f]">
              This week⌄
            </button>
          </div>
          <div className="mt-[17px] flex h-[189px]">
            <div className="flex flex-col justify-between pb-5 pr-[10px] text-[8px] text-[#a6ada6]">
              <span>500</span>
              <span>400</span>
              <span>300</span>
              <span>200</span>
              <span>100</span>
            </div>
            <div className="relative min-w-0 flex-1">
              <div className="absolute inset-0 bottom-[22px] flex flex-col justify-between">
                {[0, 1, 2, 3, 4].map((i) => (
                  <i key={i} className="h-px bg-[#f0f2ef]" />
                ))}
              </div>
              <svg
                className="absolute inset-0 h-[calc(100%-21px)] w-full overflow-visible"
                viewBox="0 0 640 190"
                preserveAspectRatio="none"
                aria-label="Message activity chart"
              >
                <defs>
                  <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#74b68b" stopOpacity=".26" />
                    <stop offset="1" stopColor="#74b68b" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 150 C40 140 50 132 90 138 S130 118 165 126 S205 94 245 111 S285 100 320 106 S365 72 405 89 S460 62 490 77 S530 48 560 63 S610 30 640 42 V190 H0Z"
                  fill="url(#area)"
                />
                <path
                  d="M0 150 C40 140 50 132 90 138 S130 118 165 126 S205 94 245 111 S285 100 320 106 S365 72 405 89 S460 62 490 77 S530 48 560 63 S610 30 640 42"
                  fill="none"
                  stroke="#4c9b68"
                  strokeWidth="3"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <div className="absolute inset-x-0 bottom-0 flex justify-between text-[8px] text-[#a0a7a0]">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                  (day) => (
                    <span key={day}>{day}</span>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>
        <section className="rounded-[7px] border border-[#e9ede8] bg-white p-[17px] max-[900px]:grid max-[900px]:grid-cols-2 max-[900px]:gap-x-5 max-[650px]:block">
          <div className="mb-2 max-[900px]:col-span-2">
            <h2 className="mb-[5px] font-[Manrope,sans-serif] text-[13px] font-bold text-[#354036]">
              Quick actions
            </h2>
            <p className="text-[11px] text-[#858d85]">
              Common tasks, one click away
            </p>
          </div>
          {[
            ["＋", "Buy a number", "Get a new number instantly", "buy"],
            ["▤", "View inbox", "Check your latest messages", "inbox"],
            ["◉", "Add funds", "Top up your balance", "wallet"],
          ].map(([icon, name, detail, route]) => (
            <Link
              className="flex items-center gap-[10px] border-t border-[#f0f2ef] py-3"
              key={name}
              to={admin ? "/admin/orders" : `/app/${route}`}
            >
              <span className="grid h-[30px] w-[30px] place-items-center rounded-[6px] bg-[#eff6ef] text-[15px] text-[#5b9567]">
                {icon}
              </span>
              <span className="flex-1">
                <b className="block text-[10px]">{name}</b>
                <small className="mt-[3px] block text-[8px] text-[#899089]">
                  {detail}
                </small>
              </span>
              <i className="text-sm not-italic text-[#859087]">→</i>
            </Link>
          ))}
        </section>
      </div>
      <section className="mt-[14px] rounded-[7px] border border-[#e9ede8] bg-white p-[17px] pb-[5px] max-[650px]:p-[14px]">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="mb-[5px] font-[Manrope,sans-serif] text-[13px] font-bold text-[#354036]">
              {admin ? "Recent platform activity" : "Recent messages"}
            </h2>
            <p className="text-[11px] text-[#858d85]">
              Your latest activity at a glance
            </p>
          </div>
          <Link
            className="text-[9px] font-bold text-[#568b61]"
            to={admin ? "/admin/activity-logs" : "/app/inbox"}
          >
            View all →
          </Link>
        </div>
        <div className="mt-[14px] overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                {["SERVICE", "NUMBER", "MESSAGE", "TIME", "STATUS"].map(
                  (item) => (
                    <th
                      className="border-t border-[#f0f2ef] px-[10px] py-3 text-[8px] font-bold tracking-[.7px] text-[#a0a8a0]"
                      key={item}
                    >
                      {item}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {messages.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td
                      className="whitespace-nowrap border-t border-[#f0f2ef] px-[10px] py-3 text-[9px] text-[#606b61]"
                      key={i}
                    >
                      {i === 4 ? (
                        <span className="rounded-full bg-[#edf6ee] px-2 py-1 text-[8px] text-[#579264]">
                          ● Received
                        </span>
                      ) : (
                        cell
                      )}
                    </td>
                  ))}
                  <td className="whitespace-nowrap border-t border-[#f0f2ef] px-[10px] py-3 text-[9px] text-[#606b61]">
                    <span className="rounded-full bg-[#edf6ee] px-2 py-1 text-[8px] text-[#579264]">
                      ● Received
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
