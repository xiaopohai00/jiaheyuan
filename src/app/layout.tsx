import type { Metadata } from "next";
import { Patrick_Hand, Comic_Neue } from "next/font/google";
import "./globals.css";
import { AgentChat } from "./components/AgentChat";

const display = Patrick_Hand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Comic_Neue({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "朋友们的小屋 🏡",
  description: "用手绘风收藏我的朋友们。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className={`${display.variable} ${body.variable}`}>
      <body className="bg-paper-texture antialiased">
        {children}
        <AgentChat />
      </body>
    </html>
  );
}
