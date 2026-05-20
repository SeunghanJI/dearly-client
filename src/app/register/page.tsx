'use client';

import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import api from '@/lib/axios';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    try {
      await api.post('/api/auth/register', form);
      router.push('/login');
    } catch {
      setError('회원가입에 실패했습니다. 입력값을 확인해 주세요.');
    }
  };

  return (
    <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-md flex-col justify-center px-4">
      <h1 className="mb-6 text-3xl font-bold text-zinc-950">회원가입</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          ['email', '이메일', 'email'],
          ['password', '비밀번호', 'password'],
          ['name', '이름', 'text'],
          ['phone', '전화번호', 'tel'],
        ].map(([key, label, type]) => (
          <label key={key} className="block text-sm font-medium text-zinc-700">
            {label}
            <input
              className="mt-2 w-full rounded-md border border-zinc-300 px-3 py-3 text-zinc-950"
              type={type}
              value={form[key as keyof typeof form]}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, [key]: event.target.value }))
              }
              required={key !== 'phone'}
            />
          </label>
        ))}
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="w-full rounded-md bg-zinc-950 px-4 py-3 text-sm font-semibold text-white">
          가입하기
        </button>
      </form>
    </main>
  );
}
