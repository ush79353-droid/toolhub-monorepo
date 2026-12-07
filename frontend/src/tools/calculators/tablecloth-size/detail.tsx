import type { ToolPageDetail } from '@/tools/page-detail';
import { TableclothGuideArticle } from './TableclothGuideArticle';
import { TABLECLOTH_FAQS, TABLECLOTH_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find finished tablecloth dimensions for rectangular, square, round, and oval tables from table size and desired drop — with optional fabric cut planning.',
  asideAriaLabel: 'Interactive Tablecloth Size Calculator',
  tocItems: TABLECLOTH_TOC_ITEMS,
  GuideArticle: TableclothGuideArticle,
  faqs: TABLECLOTH_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

