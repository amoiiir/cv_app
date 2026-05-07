import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "MyDIGITAL CV Demo",
  description: "Protected CV view powered by Payload CMS and Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
