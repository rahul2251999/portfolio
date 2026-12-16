import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = { themeColor: "#000000" };
const description = "Rahul Podugu is a Boston-based software engineer at Amazon building distributed systems and AI agents for incident response.";
const icon = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/favicon.svg`;

export const metadata: Metadata = {
  title: "Rahul Podugu — Software & AI Engineer",
  description,
  openGraph: {
    type: "website",
    url: "https://rahul2251999.github.io/portfolio",
    title: "Rahul Podugu — Software & AI Engineer",
    description,
    siteName: "Rahul Podugu Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Podugu — Software & AI Engineer",
    description,
  },
  icons: { icon, shortcut: icon },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <SmoothScroll />
        <CustomCursor />
        <ScrollProgressBar />
        {children}
      </body>
    </html>
  );
}
