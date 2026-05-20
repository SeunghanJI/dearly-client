'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import api from '@/lib/axios';
import { setAccessToken } from '@/lib/auth';
import { LoginResponse } from '@/types/auth';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    try {
      const { data } = await api.post<LoginResponse>('/api/auth/login', {
        email,
        password,
      });
      setAccessToken(data.accessToken);
      router.push('/dashboard/cards');
    } catch {
      setError('로그인에 실패했습니다. 이메일과 비밀번호를 확인해 주세요.');
    }
  };

  return (
    <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-md flex-col justify-center px-4">
      <h1 className="mb-6 text-3xl font-bold text-zinc-950">로그인</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm font-medium text-zinc-700">
          이메일
          <input
            className="mt-2 w-full rounded-md border border-zinc-300 px-3 py-3 text-zinc-950"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label className="block text-sm font-medium text-zinc-700">
          비밀번호
          <input
            className="mt-2 w-full rounded-md border border-zinc-300 px-3 py-3 text-zinc-950"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="w-full rounded-md bg-zinc-950 px-4 py-3 text-sm font-semibold text-white">
          로그인
        </button>
      </form>
      <Link href="/register" className="mt-5 text-sm text-zinc-600">
        아직 계정이 없다면 회원가입
      </Link>
    </main>
  );
}
