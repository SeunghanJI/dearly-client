'use client';

import Link from 'next/link';
import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import strings from '@/constants/strings';
import axios, { clearAccessToken } from '@/lib/axios';
import { initUser } from '@/store/user.store';

interface RootState {
  user: {
    email: string;
    nickName: string;
  };
}

export default function Header() {
  const dispatch = useDispatch();
  const { email, nickName } = useSelector((state: RootState) => state.user);
  const isLoggedIn = !!email;

  const logoutHandler = useCallback(async () => {
    try {
      await axios.post('/api/auth/logout');
    } catch {
      // Client state should still be cleared when the server session already expired.
    } finally {
      clearAccessToken();
      dispatch(initUser());
    }
  }, [dispatch]);

  return (
    <header className="sticky top-0 z-[var(--z-header)] box-border flex h-14 w-full items-center bg-[var(--color-header-bg)] px-4 shadow-[var(--shadow-surface-raised)]">
      <h3 className="mr-auto font-bold text-[var(--color-text)]">
        <Link href="/" className="text-[var(--color-text)] no-underline">
          {strings.common.brand.name}
        </Link>
      </h3>

      {isLoggedIn ? (
        <div className="flex items-center gap-4 text-sm text-[var(--color-text)]">
          <span>{strings.auth.nicknameSuffix(nickName || email)}</span>
          <button
            type="button"
            onClick={logoutHandler}
            className="cursor-pointer border-0 bg-transparent p-0 text-sm text-[var(--color-text)]"
          >
            {strings.auth.logout}
          </button>
        </div>
      ) : (
        <Link
          href="/login"
          className="text-sm text-[var(--color-text)] no-underline"
        >
          {strings.auth.login}
        </Link>
      )}
    </header>
  );
}
