"use client";

import { GlowButton } from "@/components/ui/MotionPrimitives";
import { ArrowRight, Mail } from "lucide-react";

export default function SectionCTA() {
    return (
        <section className="relative isolate overflow-hidden bg-black py-16 sm:py-24 lg:py-32 border-t border-zinc-900">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
                    <div className="max-w-xl lg:max-w-lg">
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Ready to Build Your MVP?
                        </h2>
                        <p className="mt-4 text-lg leading-8 text-zinc-300">
                            I have <span className="text-indigo-400 font-bold">2 spots available</span> this month.
                            Let's turn your idea into a shipped product in 72 hours.
                        </p>

                        <div className="mt-8 flex gap-4">
                            <a href="https://twitter.com/your_handle" target="_blank" rel="noopener noreferrer">
                                <GlowButton className="px-8 py-3 text-base">
                                    Start Your Project
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </GlowButton>
                            </a>
                            <a href="mailto:kai@example.com" className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-zinc-800">
                                <Mail className="h-4 w-4" />
                                Email Me
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
