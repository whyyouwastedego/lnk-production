import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LNK Production — Игровая студия",
  description: "LNK Production — независимая игровая студия. Создаём оригинальные игровые миры и истории.",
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