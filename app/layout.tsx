import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollToTop from "@/components/ScrollToTop";
import CursorGlow from "@/components/CursorGlow";
import AnimatedBlobs from "@/components/AnimatedBlobs";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://abdulfotix.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Abdulfotix | Frontend Developer",
    template: "%s | Abdulfotix",
  },
  description:
    "Abdulfotix is a Frontend Developer building modern, responsive, and high-performance web applications using React, Next.js, and Tailwind CSS.",
  keywords: [
    "Abdulfotix",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "Portfolio",
    "Web Developer",
    "UI/UX",
  ],
  authors: [{ name: "Abdulfotix", url: SITE_URL }],
  creator: "Abdulfotix",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Abdulfotix | Frontend Developer",
    description:
      "I build modern, responsive, and high-performance web applications using the latest technologies.",
    siteName: "Abdulfotix Portfolio",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Abdulfotix Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdulfotix | Frontend Developer",
    description:
      "I build modern, responsive, and high-performance web applications using the latest technologies.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased relative overflow-x-hidden`}>
        <ThemeProvider>
          <AnimatedBlobs />
          <CursorGlow />
          <ScrollProgress />
          {children}
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
