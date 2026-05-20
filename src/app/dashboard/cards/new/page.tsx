'use client';

import { useRouter } from 'next/navigation';
import CardForm, { CardFormValues } from '@/components/cards/CardForm';
import api from '@/lib/axios';

export default function NewCardPage() {
  const router = useRouter();

  const handleSubmit = async (values: CardFormValues) => {
    await api.post('/api/cards', {
      type: values.type,
      title: values.title,
      slug: values.slug,
      contentJson: {
        message: values.message,
        date: values.date,
        location: values.location,
      },
      thumbnailImage: null,
      isPublished: values.isPublished,
    });
    router.push('/dashboard/cards');
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold text-zinc-950">
        새 안내장 만들기
      </h1>
      <CardForm submitLabel="저장" onSubmit={handleSubmit} />
    </main>
  );
}
