import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/shell/AppShell";
import ParticleBackground from "@/components/ParticleBackground";
import LoadingScreen from "@/components/LoadingScreen";
import Terminal from "@/components/Terminal";
import CursorToggleClient from "@/components/CursorToggleClient";
import { THEME_INIT_SCRIPT } from "@/lib/theme-script";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "John Ryan Nicolas | IT Student & Developer",
    template: "%s | John Ryan Nicolas",
  },
  description:
    "Portfolio of John Ryan Nicolas — 4th-year BSIT student focused on databases (MySQL/SQL), Linux, computer hardware, and AI-assisted development.",
  openGraph: {
    title: "John Ryan Nicolas | IT Student & Developer",
    description:
      "Projects, skills, certifications, resume, and an interactive multiplayer lounge.",
    url: "https://jrn-portfolio.vercel.app/",
    siteName: "John Ryan Nicolas Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full">
        <LoadingScreen />
        <ParticleBackground />
        <AppShell>{children}</AppShell>
        <Terminal />
        <CursorToggleClient />
      </body>
    </html>
  );
}
