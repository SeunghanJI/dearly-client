import 'server-only';

import { cookies } from 'next/headers';
import { cache } from 'react';
import strings from '@/constants/strings';
import { getApiBaseUrl, isAbsoluteUrl, resolveApiUrl } from '@/lib/api-url';

type RefreshResponse = {
  data?: {
    accessToken?: string;
    email?: string;
    nickname?: string;
    isAdmin?: boolean;
    profileImage?: string;
  };
  type?: string;
  code?: string;
  message?: string;
};

type ApiErrorPayload = {
  statusCode?: number;
  message?: string;
  code?: string;
  type?: string;
};

export type ServerSession = {
  email: string;
  nickName: string;
  accessToken: string;
  profileImage: string;
  isAdmin: boolean;
};

const getUnknownServerErrorMessage = (error: unknown) => {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return strings.error.serverUnknown;
};

const logServerRequestError = (path: string, error: unknown) => {
  console.error(`[server-api] ${path}`, getUnknownServerErrorMessage(error));
};

const resolveServerApiUrl = (path: string) => {
  const resolvedUrl = resolveApiUrl(path);

  if (isAbsoluteUrl(resolvedUrl)) {
    return resolvedUrl;
  }

  if (!getApiBaseUrl()) {
    throw new Error(strings.server.apiBaseUrlMissing);
  }

  return resolvedUrl;
};

const buildCookieHeader = async () => {
  const cookieStore = await cookies();
  return cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join('; ');
};

const buildBaseHeaders = async () => {
  const cookieHeader = await buildCookieHeader();
  const headers = new Headers();

  if (cookieHeader) {
    headers.set('Cookie', cookieHeader);
  }

  return headers;
};

export const getServerSession = cache(
  async (): Promise<ServerSession | null> => {
    try {
      const headers = await buildBaseHeaders();

      if (!headers.get('Cookie')) {
        return null;
      }

      const response = await fetch(resolveServerApiUrl('/api/auth/refresh'), {
        method: 'POST',
        headers,
        cache: 'no-store',
      });

      if (!response.ok) {
        return null;
      }

      const json = (await response.json()) as RefreshResponse;
      const accessToken = json?.data?.accessToken ?? '';

      if (!accessToken) {
        return null;
      }

      return {
        email: json?.data?.email ?? '',
        nickName: json?.data?.nickname ?? '',
        accessToken,
        profileImage: json?.data?.profileImage ?? '',
        isAdmin: !!json?.data?.isAdmin,
      };
    } catch (error) {
      logServerRequestError('/api/auth/refresh', error);
      return null;
    }
  },
);

export const getServerAccessToken = async (): Promise<string | null> => {
  const session = await getServerSession();
  return session?.accessToken ?? null;
};

const buildRequestHeaders = async (
  headersInit: HeadersInit | undefined,
  authMode: 'required' | 'optional' | 'none',
) => {
  const headers = await buildBaseHeaders();
  const accessToken = authMode === 'none' ? null : await getServerAccessToken();

  if (authMode === 'required' && !accessToken) {
    throw new Error(strings.server.ssrAuthMissing);
  }

  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  }

  const initHeaders = new Headers(headersInit ?? {});
  initHeaders.forEach((value, key) => {
    headers.set(key, value);
  });

  return headers;
};

const requestServerApi = async <T>(
  path: string,
  init: RequestInit = {},
  authMode: 'required' | 'optional' | 'none',
): Promise<T> => {
  const headers = await buildRequestHeaders(init.headers, authMode);

  const response = await fetch(resolveServerApiUrl(path), {
    ...init,
    headers,
    cache: 'no-store',
  });

  if (response.ok) {
    return (await response.json()) as T;
  }

  let errorPayload: ApiErrorPayload | null = null;

  try {
    errorPayload = (await response.json()) as ApiErrorPayload;
  } catch {
    errorPayload = null;
  }

  throw new Error(
    errorPayload?.message || strings.server.requestFailed(response.status),
  );
};

const safeRequestServerApi = async <T>(
  path: string,
  fallback: T,
  init: RequestInit = {},
  authMode: 'required' | 'optional' | 'none',
): Promise<T> => {
  try {
    return await requestServerApi<T>(path, init, authMode);
  } catch (error) {
    logServerRequestError(path, error);
    return fallback;
  }
};

export const serverApiFetch = async <T>(
  path: string,
  init: RequestInit = {},
): Promise<T> => requestServerApi<T>(path, init, 'optional');

export const serverApiFetchRequired = async <T>(
  path: string,
  init: RequestInit = {},
): Promise<T> => requestServerApi<T>(path, init, 'required');

export const serverApiFetchOptional = async <T>(
  path: string,
  init: RequestInit = {},
): Promise<T> => requestServerApi<T>(path, init, 'optional');

export const serverApiFetchPublic = async <T>(
  path: string,
  init: RequestInit = {},
): Promise<T> => requestServerApi<T>(path, init, 'none');

export const safeServerApiFetch = async <T>(
  path: string,
  fallback: T,
  init: RequestInit = {},
): Promise<T> => safeRequestServerApi<T>(path, fallback, init, 'optional');

export const safeServerApiFetchRequired = async <T>(
  path: string,
  fallback: T,
  init: RequestInit = {},
): Promise<T> => safeRequestServerApi<T>(path, fallback, init, 'required');

export const safeServerApiFetchOptional = async <T>(
  path: string,
  fallback: T,
  init: RequestInit = {},
): Promise<T> => safeRequestServerApi<T>(path, fallback, init, 'optional');

export const safeServerApiFetchPublic = async <T>(
  path: string,
  fallback: T,
  init: RequestInit = {},
): Promise<T> => safeRequestServerApi<T>(path, fallback, init, 'none');
