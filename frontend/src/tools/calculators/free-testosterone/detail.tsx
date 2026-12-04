import type { ToolPageDetail } from '@/tools/page-detail';
import { FreeTestosteroneGuideArticle } from './FreeTestosteroneGuideArticle';
import { FREE_T_FAQS, FREE_T_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate free and bioavailable testosterone from total T, SHBG, and albumin (Vermeulen 1999). Educational — not a direct free-T assay.',
  asideAriaLabel: 'Interactive Free Testosterone Calculator',
  tocItems: FREE_T_TOC_ITEMS,
  GuideArticle: FreeTestosteroneGuideArticle,
  faqs: FREE_T_FAQS,
  countryRules: null,
};
