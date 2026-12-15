import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LNK Production — Последний день лета",
  description: "LNK Production — игры, в которые хочется возвращаться.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  metadataBase: new URL("https://lnk-production.vercel.app")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}