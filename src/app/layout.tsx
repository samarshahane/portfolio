import type { Metadata } from "next";
import { Unbounded, Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import AppOverlays from "@/components/app-overlays";

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["700", "800", "900"],
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://samarshahane.vercel.app"),
  title: {
    default: "Samar M. Shahane — AI Product Engineer · PM · ML · Data Science",
    template: "%s | Samar M. Shahane",
  },
  description:
    "Portfolio of Samar M. Shahane — final-year B.E. AI & Data Science engineer (2027) building LLM-powered products, ML pipelines, and human-first interfaces. Avishkar University Finalist & Cognition 1st Prize winner.",
  keywords: [
    "Samar Shahane",
    "AI Product Engineer",
    "Product Management",
    "AI Engineering",
    "Machine Learning",
    "Data Science",
    "DocVerify",
    "LAEP",
    "SIES GST",
    "Mumbai",
  ],
  authors: [{ name: "Samar M. Shahane" }],
  openGraph: {
    title: "Samar M. Shahane — AI Product Engineer · PM · ML · Data Science",
    description:
      "Building LLM-powered products, ML pipelines, and human-first interfaces — backed by 2+ years of teaching mathematics from first principles.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/samar-portrait.webp",
        width: 1080,
        height: 732,
        alt: "Samar M. Shahane",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Samar M. Shahane — AI Product Engineer",
    description:
      "Portfolio spanning Product Management, AI Engineering, ML, and Data Science.",
    images: ["/images/samar-portrait.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${unbounded.variable} ${hankenGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased min-h-screen bg-bg text-fg font-sans">
        <Providers>
          <AppOverlays />
          {children}
        </Providers>
      </body>
    </html>
  );
}
