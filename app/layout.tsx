import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ACOMUnity — A Master DAO of Sovereign DAOs",
  description:
    "A coordination protocol and shared governance commons for sovereign DAOs.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
