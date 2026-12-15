import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "What is a virtual number?",
    answer:
      "A virtual number is a phone number that allows you to receive SMS messages online without needing a physical SIM card.",
  },
  {
    question: "How do I purchase a virtual number?",
    answer:
      "Simply select a service, choose your preferred country, and click Rent Now. Your number will be assigned to you instantly.",
  },
  {
    question: "How long can I use a rented number?",
    answer:
      "The duration depends on the rental option you select. You can view the available duration before completing your purchase.",
  },
  {
    question: "How do I receive SMS messages?",
    answer:
      "Once your number is assigned, incoming SMS messages will appear directly in your dashboard.",
  },
  {
    question: "Can I get a refund if I do not receive a code?",
    answer:
      "If a rental fails to receive a verification message within the supported period, the applicable refund policy will apply.",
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
