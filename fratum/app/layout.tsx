import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Cart from "@/components/Cart";

export const metadata: Metadata = {
  title: "FRATUM",
  description: '"CLOTHING"',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <Cart />
        <main style={{ paddingTop: 52 }}>
          {children}
        </main>
      </body>
    </html>
  );
}
