import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { profileData } from "@/content/profile";
import { AnimationProvider } from "@/components/AnimationProvider";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://saurabh-sen-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profileData.name} — ${profileData.headline}`,
    template: `%s | ${profileData.name}`,
  },
  description: profileData.introduction,
  authors: [{ name: profileData.name, url: profileData.githubUrl }],
  creator: profileData.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: profileData.name,
    title: `${profileData.name} — ${profileData.headline}`,
    description: profileData.introduction,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Saurabh Sen — Data Analyst, Machine Learning and Generative AI portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileData.name} — ${profileData.headline}`,
    description: profileData.introduction,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <div id="smooth-wrapper">
          <div id="smooth-content">
            <AnimationProvider>{children}</AnimationProvider>
          </div>
        </div>
      </body>
    </html>
  );
}
