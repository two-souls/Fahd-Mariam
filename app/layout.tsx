import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Two Souls | Fahd & Mariam",
  description:
    "إلى الشخص الذي جعل حياتي تبدو كأجمل قصة خيالية.. وجودك بجانبي هو أعظم هدية.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Two Souls | Fahd & Mariam",
    description: "تخليداً لأجمل ذكرياتنا وكل لحظة عشناها سوا.",
    url: "",
    siteName: "Two Souls",
    locale: "ar_EG",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
