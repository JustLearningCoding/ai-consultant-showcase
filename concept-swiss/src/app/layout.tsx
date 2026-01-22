import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Strategy Partner | Swiss Minimalist",
  description: "Strategic AI Transformation & Executive Workshops",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
