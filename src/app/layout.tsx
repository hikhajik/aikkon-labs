import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aikkon Labs | Enterprise AI Products & Solutions",
  description:
    "Aikkon Labs builds enterprise generative AI, agentic systems, RAG platforms, and AI SaaS products. Partner with 150+ engineers shipping production AI for global organizations.",
  keywords: [
    "Aikkon Labs",
    "Enterprise AI",
    "Generative AI",
    "AI Agents",
    "Agentic AI",
    "RAG",
    "AI Consulting",
    "LLM Applications",
    "AI Automation",
  ],
  authors: [{ name: "Aikkon Labs" }],
  other: {
    "contact:email": "info@aikkon.net, hr@aikkon.net",
    "contact:locality": "Hyderabad",
    "contact:country_name": "India",
  },
  openGraph: {
    title: "Aikkon Labs | Building Enterprise AI Products for the Future",
    description:
      "Production-grade generative AI, multi-agent systems, and intelligent automation for global enterprises.",
    type: "website",
    locale: "en_US",
    siteName: "Aikkon Labs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aikkon Labs | Enterprise AI Products",
    description:
      "Building Enterprise AI Products for the Future — Generative AI, Agents, RAG, and Automation.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/aikkon-mark.svg",
    apple: "/aikkon-mark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
