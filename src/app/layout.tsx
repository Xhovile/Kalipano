import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Kalipano Hotel by Sunbird | Dowa, Malawi", template: "%s | Kalipano Hotel by Sunbird" },
  description: "Discover Kalipano Hotel by Sunbird in Dowa, Malawi. Enjoy countryside accommodation, dining, meetings and experiences beside Kalipano Dam.",
  applicationName: "Kalipano Hotel",
  icons: {
    icon: [{ url: "/kalipano-logo.webp", type: "image/webp" }],
    shortcut: [{ url: "/kalipano-logo.webp", type: "image/webp" }],
    apple: [{ url: "/kalipano-logo.webp", type: "image/webp" }]
  },
  openGraph: {
    title: "Kalipano Hotel by Sunbird",
    description: "A countryside resort in Dowa, Malawi.",
    type: "website",
    images: [{ url: "/kalipano-logo.webp", width: 384, height: 384, alt: "Kalipano Hotel logo" }]
  },
  twitter: { card: "summary", images: ["/kalipano-logo.webp"] }
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#123c2d" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
