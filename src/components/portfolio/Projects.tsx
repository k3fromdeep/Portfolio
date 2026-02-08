"use client";

import { FadeIn } from "@/components/ui/MotionPrimitives";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import Image from "next/image";

const projects = [
    {
        title: "RealtyHub",
        category: "Real Estate CRM",
        description: "Real estate CRM for agents to manage client pipelines, track showings, and automate follow-ups.",
        results: ["Built in 72 hours", "$18k commission generated", "45 active leads"],
        tech: ["Next.js", "TypeScript", "Prisma", "NextAuth"],
        image: "/placeholder-realty.png", // Will need actual screenshots later
        gradient: "from-emerald-900/20 to-emerald-900/5",
        border: "hover:border-emerald-500/50",
        text: "text-emerald-400",
        demoLink: "#cta" // Linking to our live demo
    },
    {
        title: "CreatorVault",
        category: "Content OS",
        description: "Content management tool for YouTubers to save, organize, and schedule video ideas from across the web.",
        results: ["Built in 48 hours", "4x content output", "127 ideas organized"],
        tech: ["Next.js", "Chrome Ext", "Prisma", "Tailwind"],
        image: "/placeholder-creator.png",
        gradient: "from-purple-900/20 to-purple-900/5",
        border: "hover:border-purple-500/50",
        text: "text-purple-400",
        demoLink: "#cta"
    },
    {
        title: "ShopifyAI",
        category: "E-commerce Intelligence",
        description: "AI-powered inventory prediction tool for Shopify stores to prevent stockouts and reduce overstock.",
        results: ["Built in 72 hours", "$8k saved first month", "87 products tracked"],
        tech: ["Next.js", "Shopify API", "OpenAI", "Recharts"],
        image: "/placeholder-shopify.png",
        gradient: "from-green-900/20 to-green-900/5",
        border: "hover:border-green-500/50",
        text: "text-green-400",
        demoLink: "#cta"
    }
];

export default function Projects() {
    return (
        <section id="work" className="bg-[#0a0a0a] py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Previous Work</h2>
                    <p className="mt-4 text-lg text-zinc-400">
                        High-performance MVPs shipped in days, not months.
                    </p>
                </div>

                <div className="mt-16 grid gap-8 lg:grid-cols-3">
                    {projects.map((project, i) => (
                        <FadeIn key={project.title} delay={i * 0.1}>
                            <div className={`group relative h-full flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/30 transition-all duration-300 ${project.border}`}>
                                {/* Gradient Background */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />

                                {/* Content */}
                                <div className="relative z-10 flex h-full flex-col p-8">
                                    <div className="mb-6 flex items-center justify-between">
                                        <span className={`rounded-full bg-zinc-900 px-3 py-1 text-xs font-medium border border-zinc-800 ${project.text}`}>
                                            {project.category}
                                        </span>
                                        <a href={project.demoLink} className="text-zinc-500 transition-colors hover:text-white">
                                            <ExternalLink className="h-5 w-5" />
                                        </a>
                                    </div>

                                    <h3 className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-400 transition-all">
                                        {project.title}
                                    </h3>

                                    <p className="mt-4 flex-1 text-zinc-400 leading-relaxed">
                                        {project.description}
                                    </p>

                                    <div className="my-6 space-y-2 border-y border-zinc-800/50 py-4">
                                        {project.results.map((result) => (
                                            <div key={result} className="flex items-center gap-2 text-sm text-zinc-300">
                                                <ArrowUpRight className={`h-4 w-4 ${project.text}`} />
                                                {result}
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((tech) => (
                                            <span key={tech} className="text-xs text-zinc-500 font-mono">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
