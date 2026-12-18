import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexlevr Internship Helper",
  description: "Ask questions about the Nexlevr internship.",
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
