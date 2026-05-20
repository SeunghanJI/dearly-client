'use client';

import { type ReactNode, useLayoutEffect } from 'react';
import { useSelector } from 'react-redux';
import { getApiBaseUrl } from '@/lib/api-url';
import axios, { clearAccessToken, setAccessToken } from '@/lib/axios';

interface RootState {
  ui: {
    loading: boolean;
  };
  user: {
    accessToken: string;
  };
}

type Props = {
  children: ReactNode;
};

const AuthBootstrap = ({ children }: Props) => {
  const isLoading = useSelector((state: RootState) => state.ui.loading);
  const accessToken = useSelector((state: RootState) => state.user.accessToken);

  useLayoutEffect(() => {
    axios.defaults.baseURL = getApiBaseUrl() || undefined;
    axios.defaults.withCredentials = true;

    if (accessToken) {
      setAccessToken(accessToken);
      return;
    }

    clearAccessToken();
  }, [accessToken]);

  return (
    <>
      {isLoading ? <div>Loading...</div> : null}
      {children}
    </>
  );
};

export default AuthBootstrap;
