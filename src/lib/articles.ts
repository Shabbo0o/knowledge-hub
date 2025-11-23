import type { BlocksContent } from '@strapi/blocks-react-renderer';
import { fetchStrapi, type StrapiResponse } from './strapi';

export interface CategorySummary {
  documentId: string;
  name: string;
  slug: string;
}

export interface Article {
  documentId: string;
  title: string;
  slug: string;
  content?: BlocksContent;
  publishedAt: string;
  category?: CategorySummary | null;
}

export async function getAllArticles(): Promise<Article[]> {
  const res = await fetchStrapi<StrapiResponse<Article[]>>(
    '/api/articles?populate[category][fields][0]=name&populate[category][fields][1]=slug&sort=publishedAt:desc',
  );

  return res.data;
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const res = await fetchStrapi<StrapiResponse<Article[]>>(
    `/api/articles?filters[slug][$eq]=${encodeURIComponent(
      slug,
    )}&populate[category][fields][0]=name&populate[category][fields][1]=slug`,
  );

  return res.data[0] ?? null;
}

export async function getArticlesByCategorySlug(
  categorySlug: string,
): Promise<Article[]> {
  const res = await fetchStrapi<StrapiResponse<Article[]>>(
    `/api/articles?filters[category][slug][$eq]=${encodeURIComponent(
      categorySlug,
    )}&populate[category][fields][0]=name&populate[category][fields][1]=slug&sort=publishedAt:desc`,
  );

  return res.data;
}
