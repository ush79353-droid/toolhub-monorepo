import type { ToolPageDetail } from '@/tools/page-detail';
import { PpiGuideArticle } from './PpiGuideArticle';
import { PPI_FAQS, PPI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate image PPI from pixels and physical size, reverse-solve dimensions or pixels, and compute screen PPI from resolution and diagonal — with PPI clearly distinguished from DPI.',
  asideAriaLabel: 'Interactive PPI Calculator',
  tocItems: PPI_TOC_ITEMS,
  GuideArticle: PpiGuideArticle,
  faqs: PPI_FAQS,
  countryRules: null,
};
