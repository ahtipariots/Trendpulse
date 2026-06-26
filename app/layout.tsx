import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TrendPulse",
  description: "Simple trend map for the top 100 US stocks"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
