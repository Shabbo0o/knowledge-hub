// src/routes/categories.tsx
import { createFileRoute, Link } from '@tanstack/react-router';
import {
  getAllCategories,
  type CategoryEntityWithArticles,
} from '../lib/categories';

export const Route = createFileRoute('/categories')({
  loader: async () => {
    const categories = await getAllCategories();
    return { categories };
  },
  component: CategoriesRouteComponent,
});

function CategoriesRouteComponent() {
  const { categories } = Route.useLoaderData() as {
    categories: CategoryEntityWithArticles[];
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Categories</h1>
        <p className="text-neutral-500">
          Browse articles grouped by category.
        </p>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {categories.map((category) => {
          const { name, slug, articles } = category.attributes;
          const count = articles?.data.length ?? 0;

          return (
            <li
              key={category.id}
              className="rounded-xl border border-neutral-200 bg-white p-4 hover:bg-neutral-50"
            >
              <h2 className="text-lg font-medium">
                <Link
                  to="/categories/$slug"
                  params={{ slug }}
                  className="hover:underline"
                >
                  {name}
                </Link>
              </h2>
              <p className="mt-1 text-sm text-neutral-500">
                {count === 1 ? '1 article' : `${count} articles`}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
