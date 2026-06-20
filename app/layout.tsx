import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PressureWashTracker",
  description: "Job tracker for pressure washing businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
