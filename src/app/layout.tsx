import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Ideal Painting | Alpena, MI — Residential Painting Done Right",
    template: "%s | Ideal Painting",
  },
  description:
    "Expert residential painting in Greater Alpena, MI. Interior, exterior, and specialty finishes backed by real trade knowledge, detailed planning, and the right paint systems for every surface.",
  metadataBase: new URL("https://idealpaintingcompany.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ideal Painting",
    title: "Ideal Painting | Alpena, MI — Residential Painting Done Right",
    description:
      "Expert residential painting in Greater Alpena, MI. Interior, exterior, and specialty finishes backed by real trade knowledge and detailed planning.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
