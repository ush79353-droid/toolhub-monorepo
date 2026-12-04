import type { ToolPageDetail } from '@/tools/page-detail';
import { HomaIrGuideArticle } from './HomaIrGuideArticle';
import { HOMA_FAQS, HOMA_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate HOMA-IR and QUICKI from fasting glucose and insulin. Educational — not a diagnosis of insulin resistance.',
  asideAriaLabel: 'Interactive HOMA-IR Calculator',
  tocItems: HOMA_TOC_ITEMS,
  GuideArticle: HomaIrGuideArticle,
  faqs: HOMA_FAQS,
  countryRules: null,
};
