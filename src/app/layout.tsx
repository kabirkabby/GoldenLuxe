import type { Metadata } from "next";
import { Instrument_Serif, Geist_Mono } from "next/font/google";
import { MotionProvider } from "@/components/oryvia/MotionProvider";
import { OryviaNavbar } from "@/components/oryvia/Navbar";
import { OryviaFooter } from "@/components/oryvia/Footer";
import { BRAND_INFO } from "@/data/siteContent";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: BRAND_INFO.title,
  description: BRAND_INFO.description,
  keywords: BRAND_INFO.keywords,
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${instrumentSerif.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,400i,500,500i,700,700i&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#f1eee6] text-[#171411] font-sans selection:bg-[#171411] selection:text-[#debf85]">
        <MotionProvider>
          <OryviaNavbar />
          <main className="flex-1">{children}</main>
          <OryviaFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
