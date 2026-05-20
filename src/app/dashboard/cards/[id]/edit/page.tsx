'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import CardForm, { CardFormValues } from '@/components/cards/CardForm';
import api from '@/lib/axios';
import { Card } from '@/types/card';

export default function EditCardPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const [card, setCard] = useState<Card | null>(null);

  useEffect(() => {
    const loadCard = async () => {
      const { data } = await api.get<Card>(`/api/cards/${params.id}`);
      setCard(data);
    };

    loadCard();
  }, [params.id]);

  const handleSubmit = async (values: CardFormValues) => {
    await api.patch(`/api/cards/${params.id}`, {
      type: values.type,
      title: values.title,
      slug: values.slug,
      contentJson: {
        message: values.message,
        date: values.date,
        location: values.location,
      },
      thumbnailImage: card?.thumbnailImage || null,
      isPublished: values.isPublished,
    });
    router.push('/dashboard/cards');
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold text-zinc-950">안내장 수정</h1>
      {card ? (
        <CardForm
          initialValues={card}
          submitLabel="수정 저장"
          onSubmit={handleSubmit}
        />
      ) : (
        <p className="text-zinc-500">불러오는 중...</p>
      )}
    </main>
  );
}
