"use client";

import { Check } from "lucide-react";
import { FadeIn, GlowButton } from "@/components/ui/MotionPrimitives";

const tiers = [
    {
        name: "Starter",
        price: "2,500",
        description: "Basic MVP to valid your idea.",
        features: [
            "3-5 core features",
            "Auth + Database",
            "72-hour delivery",
            "Responsive Design"
        ],
        popular: false,
    },
    {
        name: "Pro",
        price: "3,500",
        description: "Full MVP ready for paying users.",
        features: [
            "5-8 features",
            "Auth + Payments + Dashboard",
            "72-hour delivery",
            "1 week bug fixes",
        ],
        popular: true,
    },
    {
        name: "Premium",
        price: "5,000",
        description: "Advanced MVP with scale in mind.",
        features: [
            "8-10 features",
            "Full stack + Integrations",
            "Priority support",
            "2 weeks support",
        ],
        popular: false,
    },
];

export default function SectionPricing() {
    return (
        <section id="pricing" className="border-t border-zinc-900 bg-black px-6 py-24 lg:py-32">
            <div className="mx-auto max-w-7xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Fixed Pricing. No Surprises.
                    </h2>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">
                    {tiers.map((tier, i) => (
                        <FadeIn key={tier.name} delay={0.1 * i} className="h-full">
                            <div
                                className={`relative flex h-full flex-col rounded-2xl border p-8 transition-all ${tier.popular
                                    ? "border-indigo-500/50 bg-indigo-900/10 scale-105 shadow-xl shadow-indigo-500/10"
                                    : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-700"
                                    }`}
                            >
                                {tier.popular && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                        <span className="inline-flex items-center rounded-full border border-indigo-500/50 bg-black px-4 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-400">
                                            Most Popular
                                        </span>
                                    </div>
                                )}

                                <div className="mb-6">
                                    <h3 className="text-xl font-bold text-white">
                                        {tier.name}
                                    </h3>
                                    <p className="mt-2 text-sm text-zinc-400">
                                        {tier.description}
                                    </p>
                                </div>

                                <div className="mb-6">
                                    <div className="flex items-baseline">
                                        <span className="text-4xl font-bold tracking-tight text-white">
                                            ${tier.price}
                                        </span>
                                    </div>
                                </div>

                                <ul className="mb-8 flex-1 space-y-4">
                                    {tier.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-3">
                                            <Check className="h-5 w-5 shrink-0 text-indigo-400" />
                                            <span className="text-sm text-zinc-300">
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <a
                                    href="https://twitter.com/your_handle"
                                    className={`inline-flex w-full items-center justify-center rounded-lg px-6 py-3 text-sm font-bold transition-all ${tier.popular
                                            ? "bg-indigo-600 text-white hover:bg-indigo-500"
                                            : "border border-zinc-700 bg-transparent text-white hover:bg-zinc-800"
                                        }`}
                                >
                                    Start {tier.name}
                                </a>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
