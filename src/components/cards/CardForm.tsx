'use client';

import { FormEvent, useState } from 'react';
import { Card, CardType } from '@/types/card';

export interface CardFormValues {
  type: CardType;
  title: string;
  slug: string;
  message: string;
  date: string;
  location: string;
  isPublished: boolean;
}

interface CardFormProps {
  initialValues?: Partial<Card>;
  submitLabel: string;
  onSubmit: (values: CardFormValues) => Promise<void>;
}

export default function CardForm({
  initialValues,
  submitLabel,
  onSubmit,
}: CardFormProps) {
  const content = initialValues?.contentJson || {};
  const [values, setValues] = useState<CardFormValues>({
    type: initialValues?.type || 'WEDDING',
    title: initialValues?.title || '',
    slug: initialValues?.slug || '',
    message: String(content.message || ''),
    date: String(content.date || ''),
    location: String(content.location || ''),
    isPublished: initialValues?.isPublished || false,
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSaving(true);

    try {
      await onSubmit(values);
    } catch {
      setError('저장에 실패했습니다. slug 중복 또는 입력값을 확인해 주세요.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <label className="block text-sm font-medium text-zinc-700">
        타입
        <select
          className="mt-2 w-full rounded-md border border-zinc-300 px-3 py-3 text-zinc-950"
          value={values.type}
          onChange={(event) =>
            setValues((prev) => ({
              ...prev,
              type: event.target.value as CardType,
            }))
          }
        >
          <option value="WEDDING">청첩장</option>
          <option value="FUNERAL">부고장</option>
          <option value="INVITE">초대장</option>
        </select>
      </label>
      {[
        ['title', '제목'],
        ['slug', '공개 주소'],
        ['message', '메시지'],
        ['date', '날짜'],
        ['location', '장소'],
      ].map(([key, label]) => (
        <label key={key} className="block text-sm font-medium text-zinc-700">
          {label}
          <input
            className="mt-2 w-full rounded-md border border-zinc-300 px-3 py-3 text-zinc-950"
            value={String(values[key as keyof CardFormValues])}
            onChange={(event) =>
              setValues((prev) => ({ ...prev, [key]: event.target.value }))
            }
            required={key === 'title' || key === 'slug'}
          />
        </label>
      ))}
      <label className="flex items-center gap-2 text-sm font-medium text-zinc-700">
        <input
          type="checkbox"
          checked={values.isPublished}
          onChange={(event) =>
            setValues((prev) => ({
              ...prev,
              isPublished: event.target.checked,
            }))
          }
        />
        공개하기
      </label>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        className="rounded-md bg-zinc-950 px-5 py-3 text-sm font-semibold text-white disabled:bg-zinc-400"
        disabled={saving}
      >
        {saving ? '저장 중...' : submitLabel}
      </button>
    </form>
  );
}
