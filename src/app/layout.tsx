import type { Metadata } from "next";
import "./globals.css";

const basePath = process.env.PAGES_BASE_PATH || "";

export const metadata: Metadata = {
  title: "Hangul — See how Korean fits together",
  description: "Learn the logic of the Korean alphabet by building syllable blocks yourself.",
  icons: { icon: `${basePath}/icon.svg` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
