import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "ArchiveTalk",
  description: "대화와 문서를 영구히 보관하는 메신저",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "ArchiveTalk" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,       // iOS 입력창 포커스 시 자동 확대 방지
  viewportFit: "cover",  // 노치 영역 대응
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="font-sans antialiased">
        {/*
          화면 전체를 하나의 전환 단위로 묶는다. nav-forward / nav-back 타입이 붙은 이동에서만
          globals.css 의 슬라이드(모바일 전용)가 적용되고, 그 외 이동은 애니메이션 없이 바뀐다.
          채팅 목록은 레이아웃에 있어 페이지 단위 enter/exit 로는 움직이지 않으므로 루트에서 처리한다.
        */}
        <ViewTransition update={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }} default="none">
          <div>{children}</div>
        </ViewTransition>
      </body>
    </html>
  );
}
