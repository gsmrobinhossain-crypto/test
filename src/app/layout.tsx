import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "FRP Zoon - Professional FRP Unlock Platform",
  description: "Credit-based FRP unlocking service for Xiaomi, Redmi, and POCO devices with enterprise-level security and reliability.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
