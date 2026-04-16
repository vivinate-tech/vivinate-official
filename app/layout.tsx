import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import CursorGlow from "@/components/CursorGlow";
import Footer from "@/components/Footer";
import BackgroundBubbles from "@/components/BackgroundBubbles";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vivinate | Smart solution for a connected future",
  description: "Smart solution for a connected future",
  openGraph: {
    title: "Vivinate | Smart solution for a connected future",
    description: "Smart solution for a connected future",
    url: "https://vivinate.com",
    siteName: "Vivinate",
    locale: "en_US",
    type: "website",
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
      className={`${inter.variable} ${syne.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col text-white relative">
        <BackgroundBubbles />
        <ScrollProgressBar />
        <CursorGlow />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
