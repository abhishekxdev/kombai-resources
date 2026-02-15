import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kombai Directory",
  description: "Join the Kombai community",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
