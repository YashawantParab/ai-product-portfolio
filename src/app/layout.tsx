import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const SITE_URL = "https://yashawantparab.dev";
const TITLE = "Yashawant Parab | Product Portfolio";
const DESCRIPTION =
  "Senior Product Manager portfolio covering product strategy, AI-enabled workflows, decision pipelines, and product systems across energy, AdTech, telecom, media platforms, and AI governance.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0c1420",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Yashawant Parab",
  },
  description: DESCRIPTION,
  keywords: [
    "Senior Product Manager",
    "AI Strategy",
    "AI Product Strategy",
    "Product Manager Berlin",
    "HEMS Product Manager",
    "VPP Product Manager",
    "Energy Product Manager",
    "AdTech Product Strategy",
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
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-navy text-slate-50">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
