import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "Is this legal to use?",
    answer:
      "Yes. Virtual numbers exist for the same reason temporary email does — to protect your real number from spam, scams, and data leaks when you sign up for things online. We block any requests that look abusive, and we share allocation logs with law enforcement when properly compelled.",
  },
  {
    question: "How long can i use one number?",
    answer:
      "Each number is reserved for about 20 minutes — plenty of time to paste it into the signup, wait for the SMS, and finish registering. If no code arrives within the window, the rental is automatically refunded to your wallet",
  },
  {
    question: "Will the same number work twice?",
    answer:
      "No, each number is one-use only for that service. That's by design: it protects you from someone else later receiving a code meant for your account. Need to verify the same service again? Rent another fresh number, there's always live stock.",
  },
  {
    question: "Does it work for Whatsapp, Telegram, Google?",
    answer:
      "Yes — those are three of our most popular services. We have inventory across 200+ apps and websites. If a service ever blocks a particular number (rare), our system automatically falls over to the next in-stock number.",
  },
  {
    question: "What if no SMS arrives?",
    answer:
      "Cancel the rental before the timer runs out and your wallet is refunded automatically. We follow a simple rule: no code, no charge. The refund is instant, you can immediately try a different number or country.",
  },
  {
    question: "How do i pay?",
    answer:
      "You top up your wallet in Naira via Korapay (card, bank transfer, USSD) or in crypto via Cryptomus (USDT, BTC, BNB, and others). Once funded, every rental debits the wallet, no per-transaction card fees, no failed payment retries.",
  },
  {
    question: "Need bulk or large volumes?",
    answer:
      "Get in touch via the contact page. We work with high-volume customers on dedicated pricing, reserved inventory, and a direct support line. The reseller API also supports unlimited concurrent rentals out of the box.",
  },
];

export function Faq() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="px-8 md:px-18 py-16 ">
      <div className="mx-auto max-w-3xl px-5">
        <div className="mb-12 text-center">
          <p className="uppercase text-sm font-bold text-green tracking-wider">
            FAQ
          </p>
          <h2 className="font-semibold my-2">
            Questions, <span className="text-green">answered.</span>
          </h2>
          <p className="text-muted">
            Everything you need to know before getting started
          </p>
        </div>

        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {faqData.map((item, index) => (
            <div key={index} className="py-5">
              <button
                onClick={() => toggleFAQ(index)}
                className="flex w-full items-center justify-between gap-4 text-left"
                aria-expanded={activeIndex === index}
              >
                <span className="font-semibold text-gray-800 transition-colors hover:text-green-600">
                  {item.question}
                </span>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 text-xl text-gray-600 transition-all duration-300">
                  {activeIndex === index ? "-" : "+"}
                </span>
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                  activeIndex === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pt-4 max-w-2xl text-sm leading-7 text-gray-500">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
