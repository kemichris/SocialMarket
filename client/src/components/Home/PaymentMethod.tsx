import { FaLock, FaShieldVirus, FaCheckCircle } from "react-icons/fa";


export function PaymentMethods() {
  return (
    <div className="flex flex-col items-center gap-8">

      {/* Payment Methods */}
      <div className="flex flex-wrap items-center justify-center gap-4">

        <div className="flex items-center justify-center gap-2 rounded-3xl border border-gray-300 px-6 py-3 shadow-sm">
          <span className="text-base">🔵</span>
          <span className=" font-bold tracking-tight text-gray-900">
            Kora
          </span>
        </div>

        <div className="flex  items-center justify-center rounded-3xl border border-gray-300 px-6 py-3 shadow-sm">
          <span className=" font-bold italic text-blue-800">
            VISA
          </span>
        </div>

        <div className="flex  items-center justify-center rounded-3xl border border-gray-300 px-6 py-3 shadow-sm">
          <div className="flex">
            <span className="h-7 w-7 rounded-full bg-red-500" />
            <span className="-ml-3 h-7 w-7 rounded-full bg-yellow-500 opacity-90" />
          </div>
        </div>

        <div className="flex  items-center justify-center rounded-3xl border border-gray-300 px-6 py-3 shadow-sm">
          <span className=" font-bold tracking-tight text-[#172554]">
            verve
          </span>
        </div>

        <div className="flex  items-center justify-center gap-4 rounded-3xl border border-gray-300 px-8 py-3 shadow-sm">
          <svg
            className="h-8 w-8 text-gray-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path d="M3 21h18M5 18V8l7-4 7 4v10M9 18V9m6 9V9" />
          </svg>
          <span className="whitespace-nowrap  font-semibold text-gray-700">
            Bank transfer
          </span>
        </div>
      </div>

      {/* Security Badges */}
      <div className="flex flex-wrap gap-3 justify-center">
        <div className="py-2 px-5 bg-sky-200 border-border rounded-3xl flex gap-2 items-center text-green-light">
          <FaLock />
          <span className="text-sm">SSL Secured</span>
        </div>
        <div className="py-2 px-5 bg-sky-200 border-border rounded-3xl flex gap-2 items-center text-green-light">
          <FaShieldVirus />
          <span className="text-sm">256-bit Encryption</span>
        </div>
         <div className="py-2 px-5 bg-sky-200 border-border rounded-3xl flex gap-2 items-center text-green-light">
          <FaCheckCircle />
          <span className="text-sm">Secure Checkout</span>
        </div>

      </div>
    </div>
  );
}



