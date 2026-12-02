import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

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
  title: `${portfolioData.personal.displayName} — Software Development, AI & DevOps Portfolio`,
  description: portfolioData.personal.summary,
  keywords: [
    "Manoj HK",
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
      data-theme="solar-ember"
      className={`${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[var(--bg-canvas)] font-sans text-[var(--text-primary)] selection:bg-[rgba(var(--accent-primary-rgb),0.28)] selection:text-[var(--text-primary)]">
        {children}
      </body>
    </html>
  );
}
