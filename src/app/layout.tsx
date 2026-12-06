import type { Metadata } from "next";
import { DM_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  // Makes the opengraph-image / icon URLs absolute (basePath is added by Next).
  metadataBase: new URL("https://d4rkr0n1n.github.io"),
  title: "Blogs · Mridul Roy",
  description: "Notes on infrastructure, security and delivery.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Smooth in-page anchor scrolling; Next disables it during route changes.
      data-scroll-behavior="smooth"
      className={`${dmMono.variable} ${spaceGrotesk.variable} h-full motion-safe:scroll-smooth`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
