'use client';

import { useRef } from 'react';
import { Provider } from 'react-redux';
import AuthBootstrap from '@/components/common/AuthBootstrap';
import { type AppStore, makeStore } from '@/store';
import { initialUserState, type UserState } from '@/store/user.store';

type Props = {
  children: React.ReactNode;
  initialUser?: UserState | null;
};

export default function Providers({ children, initialUser }: Props) {
  const storeRef = useRef<AppStore | null>(null);

  if (!storeRef.current) {
    storeRef.current = makeStore({
      user: initialUser ?? initialUserState,
    });
  }

  return (
    <Provider store={storeRef.current}>
      <AuthBootstrap>{children}</AuthBootstrap>
    </Provider>
  );
}
