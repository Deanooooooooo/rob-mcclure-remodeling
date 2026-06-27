import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://deanooooooooo.github.io/rob-mcclure-remodeling"),
  title: "Rob McClure Remodeling | Plum Kitchen & Bath",
  description:
    "Kitchen and bath remodeling in Plum, PA, including tub-to-shower conversions, flooring, tile and finish carpentry.",
  robots: "index, follow",
  openGraph: {
    type: "website",
    title: "Rob McClure Remodeling | Plum Kitchen & Bath",
    description:
      "Kitchen and bath remodeling, tub-to-shower conversions, flooring and finish carpentry around Plum, PA.",
    url: "https://deanooooooooo.github.io/rob-mcclure-remodeling/",
    images: ["/assets/bath.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rob McClure Remodeling | Plum Kitchen & Bath",
    description:
      "Kitchen and bath remodeling in Plum, PA.",
    images: ["/assets/bath.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
