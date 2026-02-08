"use client";

import { FadeIn } from "@/components/ui/MotionPrimitives";
import { MessageSquare, FileText, Rocket, Sparkles } from "lucide-react";

const steps = [
    {
        name: "Discovery",
        description: "You describe what you need in a 30-min chat.",
        icon: MessageSquare,
    },
    {
        name: "Quote",
        description: "I give you a fixed price and timeline.",
        icon: FileText,
    },
    {
        name: "Build",
        description: "72 hours later, you have a live MVP.",
        icon: Rocket,
    },
    {
        name: "Launch",
        description: "Launch and iterate based on user feedback.",
        icon: Sparkles,
    },
];

export default function SectionProcess() {
    return (
        <section className="bg-black py-24 sm:py-32 border-t border-zinc-900">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">How It Works</h2>
                    <p className="mt-4 text-lg text-zinc-400">
                        A simple, transparent process designed for speed.
                    </p>
                </div>

                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
                        {steps.map((step, index) => (
                            <FadeIn key={step.name} delay={index * 0.1}>
                                <div className="flex flex-col items-center text-center">
                                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-900 ring-1 ring-zinc-800">
                                        <step.icon className="h-8 w-8 text-white" aria-hidden="true" />
                                    </div>
                                    <dt className="text-xl font-bold leading-7 text-white">
                                        {step.name}
                                    </dt>
                                    <dd className="mt-2 text-base leading-7 text-zinc-400">
                                        {step.description}
                                    </dd>
                                </div>
                            </FadeIn>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
}
