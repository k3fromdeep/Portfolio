"use client";

import { FadeIn, GlowButton } from "@/components/ui/MotionPrimitives";
import { ArrowRight, Code2, Database, Layout, CreditCard, Zap } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative flex min-h-[90vh] flex-col items-center justify-center px-6 pt-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/40 via-black to-black" />

            <div className="relative z-10 mx-auto max-w-5xl text-center">
                <FadeIn delay={0.1} direction="up">
                    <div className="mb-8 inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300">
                        <span className="relative flex h-2 w-2 mr-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                        </span>
                        Accepting 2 new projects for February
                    </div>
                </FadeIn>

                <FadeIn delay={0.2} direction="up">
                    <h1 className="text-5xl font-bold leading-tight tracking-tight text-white sm:text-7xl lg:text-8xl">
                        I Build SaaS MVPs in <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 animate-gradient-x">
                            72 Hours
                        </span>
                    </h1>
                </FadeIn>

                <FadeIn delay={0.3} direction="up">
                    <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
                        Full-Stack MVPs with Auth, Payments & Dashboards.
                        <br />
                        Skip the months of development. Launch your idea this week.
                    </p>
                </FadeIn>

                <FadeIn delay={0.4} direction="up">
                    <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                        <a href="https://twitter.com/your_handle" target="_blank" rel="noopener noreferrer">
                            <GlowButton className="min-w-[200px] text-lg py-6">
                                Start Your Project
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </GlowButton>
                        </a>
                        <a href="#work" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                            View Recent Work
                        </a>
                    </div>
                </FadeIn>

                <FadeIn delay={0.5} direction="up">
                    <div className="mt-16 flex flex-wrap justify-center gap-4 text-zinc-500 grayscale transition-all duration-500 hover:grayscale-0">
                        <Badge icon={Code2} text="Next.js 15" />
                        <Badge icon={Layout} text="TypeScript" />
                        <Badge icon={Database} text="Prisma" />
                        <Badge icon={CreditCard} text="Stripe" />
                        <Badge icon={Zap} text="Tailwind" />
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}

function Badge({ icon: Icon, text }: { icon: any, text: string }) {
    return (
        <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-2 text-sm font-medium text-zinc-300 hover:border-indigo-500/50 hover:bg-indigo-500/10 transition-colors">
            <Icon className="h-4 w-4" />
            {text}
        </div>
    );
}
