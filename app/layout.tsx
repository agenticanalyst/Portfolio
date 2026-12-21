import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import { profileData } from "@/content/profile";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://saurabhsen.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profileData.name} — ${profileData.headline}`,
    template: `%s | ${profileData.name}`,
  },
  description: profileData.introduction,
  keywords: [
    "Saurabh Sen",
    "Data Science",
    "Software Engineering",
    "Machine Learning",
    "Python",
    "SQL",
    "FastAPI",
    "React",
    "Next.js",
    "Jabalpur",
  ],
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
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileData.name} — ${profileData.headline}`,
    description: profileData.introduction,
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
      className={`${newsreader.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
