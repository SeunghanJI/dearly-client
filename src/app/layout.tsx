import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dearly',
  description: '모바일 안내장을 만들고 공유하는 서비스',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <header className="border-b border-zinc-200 bg-white">
          <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
            <Link href="/" className="text-lg font-bold text-zinc-950">
              Dearly
            </Link>
            <div className="flex items-center gap-4 text-sm text-zinc-700">
              <Link href="/dashboard/cards">내 안내장</Link>
              <Link href="/login">로그인</Link>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
