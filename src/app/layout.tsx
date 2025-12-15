import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Image to Component",
  description: "AI 기반 이미지/PDF to 웹 컴포넌트 변환 서비스",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
