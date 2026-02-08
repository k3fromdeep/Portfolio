"use client";

import { FadeIn } from "@/components/ui/MotionPrimitives";

const testimonials = [
    {
        body: "Kai built my CRM in 3 days. I've already closed 3 deals I would've missed. Worth every penny.",
        author: {
            name: "Sarah Chen",
            role: "Real Estate Agent",
            handle: "RealtyHub Client",
            imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        },
    },
    {
        body: "Went from idea to live product in 48 hours. My content workflow is 10x better now.",
        author: {
            name: "Mike Torres",
            role: "YouTuber (500k Subs)",
            handle: "CreatorVault User",
            imageUrl: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        },
    },
    {
        body: "Saved me $8k in stockouts the first month alone. The ROI was immediate.",
        author: {
            name: "Jessica Liu",
            role: "E-commerce Owner",
            handle: "ShopifyAI Client",
            imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        },
    },
];

export default function SectionTestimonials() {
    return (
        <section className="bg-black py-24 sm:py-32 border-t border-zinc-900">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-xl text-center">
                    <h2 className="text-lg font-semibold leading-8 tracking-tight text-indigo-400">Testimonials</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Trusted by Founders & Creators
                    </p>
                </div>
                <div className="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {testimonials.map((testimonial, index) => (
                            <FadeIn key={testimonial.author.name} delay={index * 0.1}>
                                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 text-sm leading-6">
                                    <blockquote className="text-zinc-300 italic">
                                        "{testimonial.body}"
                                    </blockquote>
                                    <div className="mt-6 flex items-center gap-x-4">
                                        <img className="h-10 w-10 rounded-full bg-zinc-800" src={testimonial.author.imageUrl} alt="" />
                                        <div>
                                            <div className="font-semibold text-white">{testimonial.author.name}</div>
                                            <div className="text-zinc-500">{testimonial.author.role}</div>
                                        </div>
                                    </div>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
