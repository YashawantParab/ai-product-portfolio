import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://yashawantparab.dev";
const TITLE = "Yashawant Parab | AI Product Manager Portfolio";
const DESCRIPTION =
  "Senior Product Manager portfolio showcasing AI-enabled decision systems across AdTech, energy regulation, home connectivity, and OTT/SmartTV platforms.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Yashawant Parab",
  },
  description: DESCRIPTION,
  keywords: [
    "AI Product Manager",
    "Senior Product Manager",
    "Product Manager Berlin",
    "AI Product Strategy",
    "RAG",
    "Agentic Workflows",
    "AdTech Product Manager",
    "Energy Product Manager",
    "Telecom Product Manager",
    "OTT Product Manager",
  ],
  authors: [{ name: "Yashawant Parab" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Yashawant Parab",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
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
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-navy text-slate-50">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
