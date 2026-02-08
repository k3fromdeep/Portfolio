"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Pricing", href: "#pricing" },
    { label: "Testimonials", href: "#testimonials" },
];

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800 bg-[#0a0a0a]/80 backdrop-blur-md">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <a href="/" className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-sm bg-blue-600" />
                        <span className="text-xl font-bold tracking-tight text-white">
                            Kai
                        </span>
                    </a>

                    <div className="hidden items-center gap-8 md:flex">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                            >
                                {link.label}
                            </a>
                        ))}
                        <a
                            href="#cta"
                            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-blue-700"
                        >
                            Get in Touch
                        </a>
                    </div>

                    <div className="md:hidden">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="text-white"
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {mobileMenuOpen && (
                    <div className="border-t border-zinc-800 py-4 md:hidden">
                        <div className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                                >
                                    {link.label}
                                </a>
                            ))}
                            <a
                                href="#cta"
                                onClick={() => setMobileMenuOpen(false)}
                                className="block w-full rounded-md bg-blue-600 px-5 py-2.5 text-center text-sm font-semibold text-white transition-all hover:bg-blue-700"
                            >
                                Get in Touch
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
