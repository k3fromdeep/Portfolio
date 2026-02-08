import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Kai | SaaS MVP Builder",
    description: "I turn ideas into production-ready SaaS products. Fast builds, clean code, real results.",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="dark">
            <body className={`${inter.className} bg-[#0a0a0a] text-white antialiased`} suppressHydrationWarning>
                {children}
            </body>
        </html>
    );
}
