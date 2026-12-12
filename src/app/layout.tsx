import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://manoj-hk.vercel.app"),
  title: `${portfolioData.personal.displayName} — NEXUS | Software Development, AI & DevOps Portfolio`,
  description: portfolioData.personal.summary,
  alternates: {
    canonical: "https://manoj-hk.vercel.app/",
  },
  openGraph: {
    title: `${portfolioData.personal.displayName} — NEXUS | Software Development, AI & DevOps Portfolio`,
    description: portfolioData.personal.summary,
    url: "https://manoj-hk.vercel.app/",
    siteName: `${portfolioData.personal.displayName} Portfolio`,
    type: "website",
  },
  keywords: [
    "Manoj HK",
    "NEXUS Portfolio",
    "Information Science and Engineering",
    "Bangalore Institute of Technology",
    "Python",
    "Java",
    "Spring Boot",
    "Flask",
    "SQL",
    "DevOps",
    "AI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="nexus"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[var(--bg-canvas)] font-sans text-[var(--text-primary)] selection:bg-[rgba(var(--accent-primary-rgb),0.28)] selection:text-[var(--text-primary)]">
        {children}
      </body>
    </html>
  );
}
