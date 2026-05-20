'use client';

import { useEffect } from 'react';
import Button from '@/components/common/Button';
import strings from '@/constants/strings';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <h2 className="text-2xl font-bold text-[var(--color-text)]">
        {strings.error.pageLoadFailed}
      </h2>
      <p className="text-sm text-[var(--color-text-subtle)]">
        {strings.error.tryAgainLater}
      </p>
      <Button type="button" onClick={reset}>
        {strings.error.retry}
      </Button>
    </section>
  );
}
