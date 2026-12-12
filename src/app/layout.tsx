import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hangul — See how Korean fits together",
  description: "Learn the logic of the Korean alphabet by building syllable blocks yourself.",
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
