"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
    {
        question: "Can I use this for unlimited projects?",
        answer:
            "Yes. The Pro and Enterprise tiers allow unlimited personal or client projects with no per-app fees.",
    },
    {
        question: "Is this a subscription?",
        answer:
            "No. This is a one-time purchase. You pay once and keep access forever.",
    },
    {
        question: "Do I get the full source code?",
        answer:
            "Yes. Every tier includes full source code. You own it and can modify it however you want.",
    },
    {
        question: "What happens if the tech stack changes?",
        answer:
            "Updates are included for life in the Pro and Enterprise tiers.",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="relative border-t border-zinc-800 bg-black px-6 py-24 lg:py-32">
            <div className="mx-auto max-w-3xl">
                <div className="text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                        Frequently Asked Questions
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-lg text-zinc-400">
                        Everything you need to know before you buy.
                    </p>
                </div>

                <div className="mt-16 space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="rounded-xl border border-zinc-800 bg-zinc-900/50 transition-all hover:border-zinc-700"
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="flex w-full items-center justify-between px-6 py-5 text-left"
                                aria-expanded={openIndex === index}
                            >
                                <span className="text-base font-medium text-white sm:text-lg">
                                    {faq.question}
                                </span>
                                <ChevronDown
                                    className={`h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-200 ${openIndex === index ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            <div
                                className={`grid transition-all duration-200 ease-in-out ${openIndex === index
                                        ? "grid-rows-[1fr] opacity-100"
                                        : "grid-rows-[0fr] opacity-0"
                                    }`}
                            >
                                <div className="overflow-hidden">
                                    <p className="px-6 pb-5 text-zinc-400">{faq.answer}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-zinc-500">
                        Still have questions?{" "}
                        <a
                            href="#"
                            className="text-white underline underline-offset-4 transition-colors hover:text-zinc-300"
                        >
                            Get in touch
                        </a>
                    </p>
                </div>
            </div>
        </section>
    );
}
