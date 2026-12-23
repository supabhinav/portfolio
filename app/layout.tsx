import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Loader } from "@/components/motion/Loader";
import { Backdrop } from "@/components/motion/Backdrop";
import { BackToTop } from "@/components/BackToTop";
import { CommandPalette } from "@/components/demos/CommandPalette";
import { Footer } from "@/components/sections/Footer";
import { profile, siteUrl } from "@/data/content";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif-face", display: "swap" });

const site = siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: `${profile.name} · SDE · ML · GenAI`, template: `%s · ${profile.name}` },
  description: profile.intro,
  keywords: ["Abhinav Jha", "Machine Learning", "RAG", "Recommender Systems", "NIT Silchar", "Portfolio", "GenAI"],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} · SDE · ML · GenAI`,
    description: profile.headline,
    type: "website",
    url: site,
  },
  twitter: { card: "summary_large_image", title: profile.name, description: profile.headline },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0d" },
    { media: "(prefers-color-scheme: light)", color: "#f3f1ea" },
  ],
};

const themeScript = `try{var t=localStorage.getItem('theme')||'dark';document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${inter.variable} ${mono.variable} ${serif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="noise min-h-screen text-fg">
        <Backdrop />
        <Loader />
        <SmoothScroll />
        <ScrollProgress />
        <Navbar />
        <CommandPalette />
        <main>{children}</main>
        <BackToTop />
        <Footer />
      </body>
    </html>
  );
}
