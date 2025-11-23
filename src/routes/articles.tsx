// src/routes/articles.tsx
import { createFileRoute, Link } from '@tanstack/react-router';
import { getAllArticles, type Article } from '../lib/articles';

export const Route = createFileRoute('/articles')({
  loader: async () => {
    const articles = await getAllArticles();
    return { articles };
  },
  component: ArticlesRouteComponent,
});

function ArticlesRouteComponent() {
  const { articles } = Route.useLoaderData() as { articles: Article[] };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Articles</h1>
        <p className="text-neutral-500">
          All knowledge base articles from Strapi.
        </p>
      </div>

      <ul className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white overflow-hidden">
        {articles.map((article) => {
          const { title, slug, category, publishedAt } = article;
          const categoryData = category ?? null;

          return (
            <li key={article.documentId} className="p-4 hover:bg-neutral-50">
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
                  {categoryData && (
                    <>
                      <span aria-hidden="true">•</span>
                      <Link
                        to="/categories/$slug"
                        params={{ slug: categoryData.slug }}
                        className="inline-flex items-center rounded-full border px-2 py-0.5 hover:bg-neutral-100"
                      >
                        {categoryData.name}
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
