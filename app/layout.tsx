import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Garage Sale Pages",
  description: "Simple garage sale pages with WhatsApp contact buttons.",
  // Decision D12, anti-crawling layer 1 of 3: noindex meta on every page.
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
