import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Rosarivo, WindSong } from "next/font/google";
import { Motion } from "./components/motion";
import "./globals.css";

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

const rosarivo = Rosarivo({
  variable: "--font-rosarivo",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const title = "Nafisa Muniyat · Finance & Investment";
const description =
  "Portfolio of Nafisa Muniyat, Bachelor of Science (Honours) in Finance and Investment, UCSI University, Kuala Lumpur, 2023.";

export const metadata: Metadata = {
  // Link previews need the live address, e.g. SITE_URL=https://example.com.
  // Left unset, Next.js uses the deployment's own address on Vercel.
  metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Nafisa Muniyat",
    url: "/",
  },
  twitter: { card: "summary_large_image", title, description },
};

// Only used for the signature in the header.
const windsong = WindSong({
  variable: "--font-windsong",
  subsets: ["latin"],
  weight: "500",
});

export const viewport: Viewport = {
  themeColor: "#12352a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${hanken.variable} ${rosarivo.variable} ${windsong.variable} antialiased`}>
      <body>
        <Motion>{children}</Motion>
      </body>
    </html>
  );
}
