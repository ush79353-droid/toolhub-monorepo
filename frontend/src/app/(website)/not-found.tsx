import { NotFoundContent } from '@/components/layout/NotFoundContent';

/**
 * Used when `notFound()` is thrown under `(website)` routes.
 * Header/Footer come from `(website)/layout.tsx` — do not duplicate them here.
 */
export default function WebsiteNotFound() {
  return <NotFoundContent />;
}
