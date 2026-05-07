import { cookies } from 'next/headers';

export type Category = {
  id: string;
  title: string;
  slug: string;
  kind: string;
  summary?: string | null;
  sortOrder?: number | null;
};

export type Article = {
  id: string;
  title: string;
  slug: string;
  organization?: string | null;
  location?: string | null;
  summary?: string | null;
  details?: string | null;
  sortDate: string;
  featured?: boolean | null;
  category:
    | string
    | {
        id: string;
        title: string;
        slug: string;
        kind: string;
      };
};

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL ?? 'http://localhost:3001';

export async function getSessionToken() {
  const cookieStore = await cookies();
  return cookieStore.get('mydigital_id_session')?.value ?? null;
}

export async function backendFetch<T>(path: string, token?: string): Promise<T> {
  const response = await fetch(`${backendUrl}${path}`, {
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Backend request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function fetchCvContent(token: string) {
  const [categoriesResponse, articlesResponse] = await Promise.all([
    backendFetch<{ docs: Category[] }>(
      '/api/categories?limit=100&sort=sortOrder',
      token,
    ),
    backendFetch<{ docs: Article[] }>(
      '/api/articles?limit=100&sort=-sortDate&depth=1',
      token,
    ),
  ]);

  const categories = [...categoriesResponse.docs].sort((left, right) => {
    return (left.sortOrder ?? 0) - (right.sortOrder ?? 0);
  });

  const articles = [...articlesResponse.docs].sort((left, right) => {
    return new Date(right.sortDate).getTime() - new Date(left.sortDate).getTime();
  });

  const sections = categories.map((category) => ({
    category,
    items: articles.filter((article) => {
      const relation = article.category;
      return typeof relation === 'string' ? relation === category.id : relation.id === category.id;
    }),
  }));

  return { categories, articles, sections };
}
