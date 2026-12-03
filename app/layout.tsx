import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VYBE — Meet the world",
  description: "Meet new people through simple, spontaneous conversations.",
  applicationName: "VYBE"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
