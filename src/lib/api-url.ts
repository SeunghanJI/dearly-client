const RAW_API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? '';

const trimTrailingSlashes = (value: string) => value.replace(/\/+$/, '');
const trimLeadingSlashes = (value: string) => value.replace(/^\/+/, '');

export const isAbsoluteUrl = (value: string) => /^https?:\/\//i.test(value);

export const getApiBaseUrl = () => {
  const trimmed = RAW_API_BASE_URL.trim();

  if (!trimmed) {
    return '';
  }

  return trimTrailingSlashes(trimmed);
};

export const resolveApiUrl = (path: string) => {
  if (isAbsoluteUrl(path)) {
    return path;
  }

  const normalizedPath = trimLeadingSlashes(path);
  const baseUrl = getApiBaseUrl();

  if (!baseUrl) {
    return `/${normalizedPath}`;
  }

  return `${baseUrl}/${normalizedPath}`;
};

export default resolveApiUrl;
