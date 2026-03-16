import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AskCZ Tech - 企业级数字员工服务平台",
  description: "让每个企业都能轻松拥有和管理专属数字员工团队。7x24小时不间断的数字劳动力，大幅降低运营成本，基于AI的持续学习和能力扩展。",
  keywords: ["数字员工", "AI助手", "企业自动化", "智能工作流", "AskCZ"],
  authors: [{ name: "AskCZ Tech" }],
  creator: "AskCZ Tech",
  publisher: "AskCZ Tech",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://askcz.com",
    title: "AskCZ Tech - 企业级数字员工服务平台",
    description: "让每个企业都能轻松拥有和管理专属数字员工团队",
    siteName: "AskCZ Tech",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AskCZ Tech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AskCZ Tech - 企业级数字员工服务平台",
    description: "让每个企业都能轻松拥有和管理专属数字员工团队",
    images: ["/og-image.png"],
    creator: "@askcztech",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
