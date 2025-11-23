// src/lib/categories.ts
import { fetchStrapi, type StrapiResponse } from './strapi';
import type { ArticleEntity } from './articles';

export interface CategoryAttributes {
  name: string;
  slug: string;
  articles?: {
    data: ArticleEntity[];
  };
}

export interface CategoryEntityWithArticles {
  id: number;
  attributes: CategoryAttributes;
}

export async function getAllCategories(): Promise<CategoryEntityWithArticles[]> {
  const res = await fetchStrapi<StrapiResponse<CategoryEntityWithArticles[]>>(
    '/api/categories?populate[articles][fields][0]=title&populate[articles][fields][1]=slug',
  );

  return res.data;
}

export async function getCategoryBySlug(
  slug: string,
): Promise<CategoryEntityWithArticles | null> {
  const res = await fetchStrapi<StrapiResponse<CategoryEntityWithArticles[]>>(
    `/api/categories?filters[slug][$eq]=${encodeURIComponent(
      slug,
    )}&populate[articles][fields][0]=title&populate[articles][fields][1]=slug`,
  );

  return res.data[0] ?? null;
}
