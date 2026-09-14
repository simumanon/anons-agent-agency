import { Inter } from "next/font/google";
import "./globals.css";
import type { Metadata, Viewport } from "next";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Anon's Agent — AI Services Agency",
  description:
    "The all-in-one umbrella: IT/dev, design, content, automation & performance marketing under one roof. We work with businesses to reach the market top.",
  openGraph: {
    title: "Anon's Agent — AI Services Agency",
    description:
      "We don't work for businesses, we work with businesses — aiming to take the business to the market top.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#fafafa",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}