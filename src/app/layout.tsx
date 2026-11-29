import { SITE_NAME, SITE_TAGLINE } from "./lib/branding";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { APPEARANCE_BOOTSTRAP } from "./lib/appearance";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${SITE_NAME} | ${SITE_TAGLINE}`,
  description: "Unabhängige Lernplattform mit interaktiven Übungen zur IHK-Prüfung für Fachinformatikerinnen und Fachinformatiker der Systemintegration in Baden-Württemberg.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head><script dangerouslySetInnerHTML={{ __html: APPEARANCE_BOOTSTRAP }} /></head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
