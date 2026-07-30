import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "tenkarars アプリを開く",
  description: "tenkararsのiOSアプリを安全に開くための案内ページです。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
