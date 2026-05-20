'use client';

import { useParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import api from '@/lib/axios';
import { Card } from '@/types/card';

const typeLabel = {
  WEDDING: '청첩장',
  FUNERAL: '부고장',
  INVITE: '초대장',
};

export default function PublicCardPage() {
  const params = useParams<{ slug: string }>();
  const [card, setCard] = useState<Card | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const loadCard = async () => {
      try {
        const { data } = await api.get<Card>(`/api/public/cards/${params.slug}`);
        setCard(data);
      } catch {
        setNotFound(true);
      }
    };

    loadCard();
  }, [params.slug]);

  const tone = useMemo(() => {
    if (card?.type === 'FUNERAL') {
      return 'border-zinc-700 bg-zinc-950 text-white';
    }

    if (card?.type === 'INVITE') {
      return 'border-sky-200 bg-sky-50 text-sky-950';
    }

    return 'border-rose-200 bg-rose-50 text-rose-950';
  }, [card?.type]);

  if (notFound) {
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-zinc-950">
          공개된 안내장을 찾을 수 없습니다.
        </h1>
      </main>
    );
  }

  if (!card) {
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center text-zinc-500">
        불러오는 중...
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <article className={`rounded-lg border p-8 text-center ${tone}`}>
        <p className="mb-5 text-sm font-semibold">{typeLabel[card.type]}</p>
        <h1 className="mb-8 text-3xl font-bold">{card.title}</h1>
        <p className="mx-auto mb-8 max-w-md whitespace-pre-line leading-8">
          {String(card.contentJson.message || '')}
        </p>
        <dl className="mx-auto grid max-w-md gap-4 text-left text-sm">
          <div className="rounded-md bg-white/70 p-4 text-zinc-800">
            <dt className="font-semibold">날짜</dt>
            <dd className="mt-1">{String(card.contentJson.date || '-')}</dd>
          </div>
          <div className="rounded-md bg-white/70 p-4 text-zinc-800">
            <dt className="font-semibold">장소</dt>
            <dd className="mt-1">{String(card.contentJson.location || '-')}</dd>
          </div>
        </dl>
      </article>
    </main>
  );
}
