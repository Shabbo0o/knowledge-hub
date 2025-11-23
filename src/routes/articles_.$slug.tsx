// src/routes/articles_.$slug.tsx
import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { getArticleBySlug, type Article } from '../lib/articles';
import { RichText } from '../components/RichText';
import { ArticleMeta } from '../components/ArticleMeta';

export const Route = createFileRoute('/articles_/$slug')({
  loader: async ({ params }) => {
    const article = await getArticleBySlug(params.slug);
    if (!article) {
      throw notFound({
        message: `Article with slug "${params.slug}" not found`,
      });
    }
    return { article };
  },
  component: ArticleRouteComponent,
});

function ArticleRouteComponent() {
  const { article } = Route.useLoaderData() as { article: Article };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <Link
        to="/articles"
        className="text-sm text-blue-600 hover:underline"
      >
        ← All articles
      </Link>

      <ArticleMeta article={article} />

      {article.content && <RichText content={article.content} />}
    </div>
  );
}
