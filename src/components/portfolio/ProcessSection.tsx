"use client";

import { FadeIn } from "@/components/ui/MotionPrimitives";
import { MessageSquare, Code2, Rocket } from "lucide-react";

const steps = [
    {
        number: "01",
        title: "Discovery Call",
        description: "We align on your idea, target users, and core features. You leave with a clear scope and timeline.",
        icon: MessageSquare,
    },
    {
        number: "02",
        title: "Build Sprint",
        description: "I build your MVP with auth, payments, and a polished UI. Daily updates keep you in the loop.",
        icon: Code2,
    },
    {
        number: "03",
        title: "Launch & Handoff",
        description: "Deployed, documented, and ready for users. Full source code ownership is yours from day one.",
        icon: Rocket,
    },
];

export default function ProcessSection() {
    return (
        <section id="process" className="border-t border-zinc-800 bg-[#0a0a0a] px-6 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl">
                <FadeIn direction="up">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            How It Works
                        </h2>
                        <p className="mt-4 text-lg text-zinc-400">
                            A proven process to go from idea to live product.
                        </p>
                    </div>
                </FadeIn>

                <div className="mt-16 grid gap-8 lg:grid-cols-3">
                    {steps.map((step, i) => (
                        <FadeIn key={step.number} delay={i * 0.15}>
                            <div className="group relative rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 transition-all hover:border-zinc-700">
                                <div className="mb-6 flex items-center gap-4">
                                    <span className="text-4xl font-bold text-zinc-800 transition-colors group-hover:text-blue-600/30">
                                        {step.number}
                                    </span>
                                    <step.icon className="h-6 w-6 text-blue-500" />
                                </div>
                                <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                                <p className="mt-3 leading-relaxed text-zinc-400">{step.description}</p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
