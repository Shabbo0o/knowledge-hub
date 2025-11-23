import { Link } from '@tanstack/react-router';
import type { Article } from '../lib/articles';

interface ArticleMetaProps {
  article: Article;
  showCategoryLink?: boolean;
}

export function ArticleMeta({ article, showCategoryLink = true }: ArticleMetaProps) {
  const { title, publishedAt, category } = article;

  return (
    <header className="mb-4 space-y-2">
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      <div className="flex flex-wrap gap-2 text-sm text-neutral-500">
        <time dateTime={publishedAt}>
          {new Date(publishedAt).toLocaleDateString()}
        </time>
        {category && (
          <>
            <span aria-hidden="true">•</span>
            {showCategoryLink ? (
              <Link
                to="/categories/$slug"
                params={{ slug: category.slug }}
                className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium hover:bg-neutral-100"
              >
                {category.name}
              </Link>
            ) : (
              <span>{category.name}</span>
            )}
          </>
        )}
      </div>
    </header>
  );
}
