import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { SavedItemsProvider } from "@/components/saved-items-provider";

export const metadata: Metadata = {
  title: "CampusMart",
  description: "A simple campus marketplace listing browser.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SavedItemsProvider>
          <header className="site-header">
            <Link className="brand" href="/">CampusMart</Link>
            <nav className="site-nav" aria-label="Main navigation">
              <Link href="/">Browse</Link>
              <Link href="/saved">Saved items</Link>
            </nav>
          </header>
          <main>{children}</main>
        </SavedItemsProvider>
      </body>
    </html>
  );
}
