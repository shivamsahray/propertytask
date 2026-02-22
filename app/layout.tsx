import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Property App",
  description: "Simple SEO-friendly property details pages built with Next.js App Router.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-100 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
