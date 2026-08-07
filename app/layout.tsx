import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Visual Page Designer",
  description: "A simple Elementor/Webflow-style drag and drop page designer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
