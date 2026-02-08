"use client";

import { FadeIn } from "@/components/ui/MotionPrimitives";
import { Star } from "lucide-react";

const testimonials = [
    {
        quote: "Kai delivered our MVP in 3 days. What would have taken us months was live and generating revenue in under a week.",
        name: "Alex R.",
        role: "Founder, RealtyHub",
        stars: 5,
    },
    {
        quote: "The code quality was production-grade from day one. Clean architecture, great docs, and it just works.",
        name: "Sarah K.",
        role: "CEO, CreatorVault",
        stars: 5,
    },
    {
        quote: "I've worked with agencies that charged 10x more and delivered less. Kai is the real deal for SaaS builders.",
        name: "Marcus T.",
        role: "CTO, ShopifyAI",
        stars: 5,
    },
];

export default function TestimonialsSection() {
    return (
        <section id="testimonials" className="border-t border-zinc-800 bg-[#0a0a0a] px-6 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl">
                <FadeIn direction="up">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            What Clients Say
                        </h2>
                        <p className="mt-4 text-lg text-zinc-400">
                            Results speak louder than promises.
                        </p>
                    </div>
                </FadeIn>

                <div className="mt-16 grid gap-8 lg:grid-cols-3">
                    {testimonials.map((testimonial, i) => (
                        <FadeIn key={testimonial.name} delay={i * 0.15}>
                            <div className="flex h-full flex-col rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 transition-all hover:border-zinc-700">
                                <div className="mb-4 flex gap-1">
                                    {Array.from({ length: testimonial.stars }).map((_, j) => (
                                        <Star key={j} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                                    ))}
                                </div>
                                <blockquote className="flex-1 text-zinc-300 leading-relaxed">
                                    &ldquo;{testimonial.quote}&rdquo;
                                </blockquote>
                                <div className="mt-6 border-t border-zinc-800 pt-6">
                                    <p className="font-semibold text-white">{testimonial.name}</p>
                                    <p className="text-sm text-zinc-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
