// src/app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL("https://ojasos.com"),
  title: {
    default: "OjasOS – Visual Intelligence Operating System",
    template: "%s | OjasOS",
  },
  description:
    "OjasOS is a Visual Reasoning AI Operating System that turns text into diagrams, 3D STEM visuals, and structured knowledge, powered by India-first news and document intelligence.",
  keywords: [
    "OjasOS",
    "Visual Intelligence",
    "India news AI",
    "diagram GPT",
    "STEM visuals",
    "RAG OS",
    "UPSC AI notes",
    "CA CS AI assistant",
  ],
  openGraph: {
    type: "website",
    url: "https://ojasos.com",
    siteName: "OjasOS",
    title: "OjasOS – Visual Intelligence Operating System",
    description:
      "The AI that draws your thoughts – diagrams, 3D visuals, documents, and India-focused news intelligence in one workspace.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "OjasOS Visual Intelligence OS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OjasOS – Visual Intelligence Operating System",
    description:
      "AI OS for diagrams, documents, India-first news, and 3D STEM visuals.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      en: "/",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#020617] text-slate-50 antialiased">
        {/* Plausible Analytics – runs on all pages */}
        <Script
          defer
          data-domain="ojasos.com"
          src="https://plausible.io/js/script.js"
        />
        {children}
      </body>
    </html>
  );
}
