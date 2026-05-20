'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import { Card } from '@/types/card';

export default function CardsPage() {
  const [cards, setCards] = useState<Card[]>([]);

  const loadCards = async () => {
    const { data } = await api.get<Card[]>('/api/cards');
    setCards(data);
  };

  const deleteCard = async (id: number) => {
    if (!window.confirm('안내장을 삭제할까요?')) {
      return;
    }

    await api.delete(`/api/cards/${id}`);
    await loadCards();
  };

  useEffect(() => {
    loadCards();
  }, []);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-zinc-950">내 안내장</h1>
        <Link
          href="/dashboard/cards/new"
          className="rounded-md bg-zinc-950 px-4 py-2 text-sm font-semibold text-white"
        >
          새 안내장 만들기
        </Link>
      </div>
      <div className="space-y-3">
        {cards.map((card) => (
          <article
            key={card.id}
            className="rounded-lg border border-zinc-200 bg-white p-5"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-zinc-950">
                  {card.title}
                </h2>
                <p className="mt-1 text-sm text-zinc-600">
                  {card.type} · {card.isPublished ? '공개' : '비공개'}
                </p>
                <p className="mt-2 text-sm text-zinc-500">
                  /c/{card.slug}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {card.isPublished && (
                  <Link
                    href={`/c/${card.slug}`}
                    className="rounded-md border border-zinc-300 px-3 py-2 text-sm"
                  >
                    공개 링크
                  </Link>
                )}
                <Link
                  href={`/dashboard/cards/${card.id}/edit`}
                  className="rounded-md border border-zinc-300 px-3 py-2 text-sm"
                >
                  수정
                </Link>
                <button
                  onClick={() => deleteCard(card.id)}
                  className="rounded-md border border-red-300 px-3 py-2 text-sm text-red-600"
                >
                  삭제
                </button>
              </div>
            </div>
          </article>
        ))}
        {cards.length === 0 && (
          <p className="rounded-lg border border-dashed border-zinc-300 p-8 text-center text-zinc-500">
            아직 만든 안내장이 없습니다.
          </p>
        )}
      </div>
    </main>
  );
}
