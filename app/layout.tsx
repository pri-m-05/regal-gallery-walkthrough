import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Regal Gallery Walkthrough",
  description: "create an interactive webpage to to walk through a art galeries available peices. keep it classy and regal"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}