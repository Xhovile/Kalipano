import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kalipano Hotel by Sunbird | A Countryside Escape in Dowa",
  description:
    "Discover Kalipano Hotel by Sunbird, a countryside resort in Dowa, Malawi, beside the calm waters of Kalipano Dam.",
  applicationName: "Kalipano Hotel",
  robots: {
    index: false,
    follow: false
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#123c2d"
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
