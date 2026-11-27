import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f4f2ee",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Tisha Bagaria — AI, ML & Full-Stack Developer",
  description:
    "Computer Science undergraduate passionate about Artificial Intelligence, Machine Learning, and Full-Stack Development.",
  openGraph: {
    title: "Tisha Bagaria — AI, ML & Full-Stack Developer",
    description:
      "Portfolio of Tisha Bagaria — AI, ML & Full-Stack Developer based in Ahmedabad, India.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Tisha Bagaria" }],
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
      className={`${interTight.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
