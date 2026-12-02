import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CREEKVIEW Lawns & Restaurant",
  description: "Reserve your table, explore our menu and discover live events in Mumbai, Thane."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
