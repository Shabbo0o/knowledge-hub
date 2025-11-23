// src/routes/categories_.$slug.tsx
import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import {
  getCategoryBySlug,
  type CategoryEntityWithArticles,
} from '../lib/categories';

export const Route = createFileRoute('/categories_/$slug')({
  loader: async ({ params }) => {
    const category = await getCategoryBySlug(params.slug);
    if (!category) {
      throw notFound({
        message: `Category with slug "${params.slug}" not found`,
      });
    }
    return { category };
  },
  component: CategoryRouteComponent,
});

function CategoryRouteComponent() {
  const { category } = Route.useLoaderData() as {
    category: CategoryEntityWithArticles;
  };

  const { name, articles } = category.attributes;
  const articleList = articles?.data ?? [];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-6">
      <Link
        to="/categories"
        className="text-sm text-blue-600 hover:underline"
      >
        ← All categories
      </Link>

      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">{name}</h1>
        <p className="text-neutral-500">
          Articles in the <span className="font-medium">{name}</span> category.
        </p>
      </div>

      <ul className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white overflow-hidden">
        {articleList.length > 0 ? (
          articleList.map((article) => {
            const { title, slug, publishedAt } = article.attributes;

            return (
              <li key={article.id} className="p-4 hover:bg-neutral-50">
                <div className="flex flex-col gap-1">
                  <h2 className="text-lg font-medium">
                    <Link
                      to="/articles/$slug"
                      params={{ slug }}
                      className="hover:underline"
                    >
                      {title}
                    </Link>
                  </h2>
                  <div className="flex flex-wrap gap-2 text-xs text-neutral-500">
                    <time dateTime={publishedAt}>
                      {new Date(publishedAt).toLocaleDateString()}
                    </time>
                    <span aria-hidden="true">•</span>
                    <span>{name}</span>
                  </div>
                </div>
              </li>
            );
          })
        ) : (
          <li className="p-4 text-sm text-neutral-500">
            No articles in this category yet.
          </li>
        )}
      </ul>
    </div>
  );
}
