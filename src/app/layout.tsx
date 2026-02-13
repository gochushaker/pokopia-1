import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import { logoutAction } from "@/app/auth/actions";
import { getCurrentUser } from "@/lib/auth";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pokopia.co.kr"),
  title: "포코피아 팬페이지 | pokopia.co.kr",
  description: "포코피아 팬페이지와 공략 커뮤니티",
  openGraph: {
    title: "포코피아 팬페이지",
    description: "포코피아 공략/게시판/정보 공유",
    url: "https://pokopia.co.kr",
    siteName: "Pokopia",
    type: "website",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  return (
    <html lang="ko">
      <body>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9456511687786459"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <header className="site-header">
          <div className="wrap nav">
            <Link href="/" className="logo">Pokopia</Link>
            <nav>
              <Link href="/guides">공략</Link>
              <Link href="/board">게시판</Link>
              <Link href="/about">소개</Link>
              <Link href="/contact">문의</Link>
            </nav>
            <div className="row-gap">
              {user ? (
                <>
                  <span className="muted">@{user.username}</span>
                  <form action={logoutAction}>
                    <button className="btn btn-ghost" type="submit">로그아웃</button>
                  </form>
                </>
              ) : (
                <>
                  <Link href="/auth/login" className="btn btn-ghost">로그인</Link>
                  <Link href="/auth/signup" className="btn">회원가입</Link>
                </>
              )}
            </div>
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-links">
            <Link href="/privacy">개인정보처리방침</Link>
            <Link href="/terms">이용약관</Link>
            <Link href="/disclaimer">면책조항</Link>
            <Link href="/ad-policy">광고정책</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
