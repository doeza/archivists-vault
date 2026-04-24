import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Archivist's Vault — Internal Systems",
  description: "Decommissioned document archive. Authorized personnel only.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="scanlines" aria-hidden />
        {children}
      </body>
    </html>
  );
}
