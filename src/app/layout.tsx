import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TulsaCrete AI Marketing Platform",
  description: "AI-powered marketing automation for TulsaCrete concrete contractor in Tulsa, OK. SEO, social media, and content generation.",
  keywords: ["TulsaCrete", "concrete contractor", "Tulsa", "marketing", "AI", "SEO", "concrete", "driveway"],
  authors: [{ name: "TulsaCrete" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "TulsaCrete Marketing Platform",
    description: "AI-powered marketing for Tulsa's premier concrete contractor",
    url: "https://tulsacrete.com",
    siteName: "TulsaCrete",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TulsaCrete Marketing Platform",
    description: "AI-powered marketing for Tulsa's premier concrete contractor",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
