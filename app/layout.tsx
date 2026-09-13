import { Space_Grotesk, Archivo } from "next/font/google";
import "./globals.css";
import type { Metadata, Viewport } from "next";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-archivo",
});
const space = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  title: "Anon's Agent — AI Services Agency",
  description:
    "Hey, I'm Anon. I run a one-man AI agency that ships AI apps, bots, agents and automations for businesses — and uses AI to grow them. Dhaka, available worldwide.",
  openGraph: {
    title: "Anon's Agent — AI Services Agency",
    description: "I build AI for business. And I use AI to grow businesses.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbfbfb",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${space.variable} ${archivo.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}