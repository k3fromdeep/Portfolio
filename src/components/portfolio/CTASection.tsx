"use client";

import { FadeIn, GlowButton } from "@/components/ui/MotionPrimitives";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
    return (
        <section id="cta" className="border-t border-zinc-800 bg-[#0a0a0a] px-6 py-24 sm:py-32">
            <div className="mx-auto max-w-4xl text-center">
                <FadeIn direction="up">
                    <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                        Ready to Ship Your MVP?
                    </h2>
                    <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
                        Let&apos;s turn your idea into a live product. Book a free discovery call and get a scope estimate within 24 hours.
                    </p>

                    <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                        <a href="https://twitter.com/your_handle" target="_blank" rel="noopener noreferrer">
                            <GlowButton className="min-w-[200px] text-lg py-6">
                                Book a Call
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </GlowButton>
                        </a>
                        <a
                            href="mailto:hello@kai.dev"
                            className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
                        >
                            or email me directly
                        </a>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
