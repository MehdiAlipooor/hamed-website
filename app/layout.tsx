import type { Metadata } from "next";
import { fontDana, fontModam } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "نوین‌ساز — ساخت‌وساز",
  description:
    "بهترین ساختمان خود را با ما بسازید. کیفیت، مهارت و تحویل به‌موقع.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${fontDana.variable} ${fontModam.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}