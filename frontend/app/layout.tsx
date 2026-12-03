import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat, Oswald, Syncopate } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

// Home hero only: Montserrat carries the body copy, Syncopate the HUNTERZ wordmark.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const syncopate = Syncopate({
  variable: "--font-syncopate",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Hunterz Car Accessories | Car Modification in Vijayawada",
  description:
    "Premium car accessories, PPF, ceramic coating, audio, interiors and 4x4 modification in Vijayawada. Genuine brands, professionally installed under one roof.",
  keywords: [
    "car accessories Vijayawada",
    "car modification Vijayawada",
    "PPF",
    "ceramic coating",
    "car audio",
    "Thar modification",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${oswald.variable} ${montserrat.variable} ${syncopate.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
