"use client";

import { FadeIn } from "@/components/ui/MotionPrimitives";
import { Check } from "lucide-react";

const tiers = [
    {
        name: "MVP Sprint",
        price: "4,900",
        description: "Perfect for validating your first SaaS idea.",
        features: [
            "Full-stack MVP (Next.js + TypeScript)",
            "Auth, payments & dashboard",
            "Mobile-responsive UI",
            "Deployed to Vercel",
            "Source code handoff",
        ],
        cta: "Start Your Project",
        popular: false,
    },
    {
        name: "Growth Build",
        price: "9,500",
        description: "For founders ready to scale with advanced features.",
        features: [
            "Everything in MVP Sprint",
            "Admin dashboard",
            "API integrations",
            "Analytics & monitoring",
            "2 weeks of post-launch support",
        ],
        cta: "Start Your Project",
        popular: true,
    },
    {
        name: "Custom",
        price: "Let's Talk",
        description: "For complex products that need a tailored approach.",
        features: [
            "Custom architecture",
            "Team onboarding",
            "Ongoing development",
            "Priority support",
            "Flexible scope",
        ],
        cta: "Book a Call",
        popular: false,
    },
];

export default function PricingSection() {
    return (
        <section id="pricing" className="border-t border-zinc-800 bg-[#0a0a0a] px-6 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl">
                <FadeIn direction="up">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Transparent Pricing
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
                            Fixed-price packages. No hourly billing. No surprises.
                        </p>
                    </div>
                </FadeIn>

                <div className="mt-16 grid gap-8 lg:grid-cols-3">
                    {tiers.map((tier, i) => (
                        <FadeIn key={tier.name} delay={0.15 * i} className="h-full">
                            <div
                                className={`relative flex h-full flex-col rounded-2xl border p-8 transition-all ${
                                    tier.popular
                                        ? "border-blue-600 bg-blue-600/5 shadow-lg shadow-blue-600/10"
                                        : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-700"
                                }`}
                            >
                                {tier.popular && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                        <span className="inline-flex items-center rounded-full bg-blue-600 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                                            Most Popular
                                        </span>
                                    </div>
                                )}

                                <div className="mb-6">
                                    <h3 className="text-xl font-semibold text-white">{tier.name}</h3>
                                    <p className="mt-2 text-sm text-zinc-400">{tier.description}</p>
                                </div>

                                <div className="mb-6">
                                    <div className="flex items-baseline">
                                        {tier.price.includes(",") ? (
                                            <>
                                                <span className="text-sm text-zinc-400">$</span>
                                                <span className="text-5xl font-bold tracking-tight text-white">{tier.price}</span>
                                            </>
                                        ) : (
                                            <span className="text-4xl font-bold tracking-tight text-white">{tier.price}</span>
                                        )}
                                    </div>
                                </div>

                                <ul className="mb-8 flex-1 space-y-4">
                                    {tier.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-3">
                                            <Check className="h-5 w-5 shrink-0 text-blue-500" />
                                            <span className="text-sm text-zinc-300">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <a
                                    href="#cta"
                                    className={`inline-flex w-full items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition-all ${
                                        tier.popular
                                            ? "bg-blue-600 text-white hover:bg-blue-700"
                                            : "border border-zinc-700 text-white hover:bg-zinc-800"
                                    }`}
                                >
                                    {tier.cta}
                                </a>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
