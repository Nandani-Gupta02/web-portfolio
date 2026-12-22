import CustomCursor from "@/components/Cursor";
import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Nandani Gupta — Visual Designer, Video Editor & Creative Developer",
  description: "Portfolio of Nandani Gupta, based in Kanpur, India.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="bg-[#FAF8F5] text-[#181516] antialiased selection:bg-[#91001D] selection:text-white">
  <CustomCursor />
  <SmoothScroll>{children}</SmoothScroll>
</body>
    </html>
  );
}
