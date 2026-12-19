import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Kalipano Hotel by Sunbird | Dowa, Malawi", template: "%s | Kalipano Hotel by Sunbird" },
  description: "Discover Kalipano Hotel by Sunbird in Dowa, Malawi. Enjoy countryside accommodation, dining, meetings and experiences beside Kalipano Dam.",
  applicationName: "Kalipano Hotel",
  openGraph: { title: "Kalipano Hotel by Sunbird", description: "A countryside resort in Dowa, Malawi.", type: "website" }
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#123c2d" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
