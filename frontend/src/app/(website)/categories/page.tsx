import type { Metadata } from 'next';
import { CategoriesClient } from '@/components/categories/CategoriesClient';
import { getPublicCategories } from '@/server/catalog/categories';

export const metadata: Metadata = {
  title: 'Calculator Categories | Browse Free Online Tools',
  description:
    'Browse free online calculators and unit converters by category — finance, health, math, science, construction, and everyday measurements.',
};

export default async function CategoriesPage() {
  const categories = await getPublicCategories();
  return <CategoriesClient categories={categories} />;
}
