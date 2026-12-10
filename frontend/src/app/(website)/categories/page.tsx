import type { Metadata } from 'next';
import { CategoriesClient } from '@/components/categories/CategoriesClient';
import { getPublicCategories } from '@/server/catalog/categories';
import { pageSocialMetadata } from '@/lib/seo/page-social';

const title = 'Calculator Categories | Browse Free Online Tools';
const description =
  'Browse free online calculators and unit converters by category — finance, health, math, science, construction, and everyday measurements.';

export const metadata: Metadata = {
  title,
  description,
  ...pageSocialMetadata({ title, description, path: '/categories' }),
};

export default async function CategoriesPage() {
  const categories = await getPublicCategories();
  return <CategoriesClient categories={categories} />;
}
