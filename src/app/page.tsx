import Link from 'next/link';

export default function Page() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-5xl flex-col justify-center px-4">
      <p className="mb-3 text-sm font-semibold text-rose-700">Dearly MVP</p>
      <h1 className="mb-4 max-w-2xl text-4xl font-bold text-zinc-950">
        소중한 소식을 간단히 만들고 공개 링크로 공유하세요.
      </h1>
      <p className="mb-8 max-w-2xl leading-7 text-zinc-600">
        청첩장, 부고장, 초대장을 MVP 폼으로 생성하고 로그인 없이 볼 수
        있는 공개 페이지를 제공합니다.
      </p>
      <div className="flex gap-3">
        <Link
          href="/dashboard/cards"
          className="rounded-md bg-zinc-950 px-5 py-3 text-sm font-semibold text-white"
        >
          내 안내장 보기
        </Link>
        <Link
          href="/register"
          className="rounded-md border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-800"
        >
          회원가입
        </Link>
      </div>
    </main>
  );
}
