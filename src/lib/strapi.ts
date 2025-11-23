// src/lib/strapi.ts
// Small helper around the Strapi URL + fetch

const STRAPI_URL = import.meta.env.VITE_STRAPI_URL ?? 'http://localhost:1337';

export function getStrapiURL(path: string): string {
  if (!path) return STRAPI_URL;
  if (path.startsWith('http')) return path;
  return `${STRAPI_URL}${path}`;
}

export interface StrapiResponse<T> {
  data: T;
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
    [key: string]: unknown;
  };
}

export async function fetchStrapi<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const url = getStrapiURL(path);
  const res = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  if (!res.ok) {
    let text = '';
    try {
      text = await res.text();
    } catch {
      // ignore
    }
    throw new Error(`Strapi request failed (${res.status}) for ${url}: ${text}`);
  }

  return (await res.json()) as T;
}
