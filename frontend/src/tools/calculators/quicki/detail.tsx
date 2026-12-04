import type { ToolPageDetail } from '@/tools/page-detail';
import { QuickiGuideArticle } from './QuickiGuideArticle';
import { QUICKI_FAQS, QUICKI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute QUICKI from fasting insulin and glucose. Educational estimate of insulin sensitivity — not a diagnosis.',
  asideAriaLabel: 'Interactive QUICKI Calculator',
  tocItems: QUICKI_TOC_ITEMS,
  GuideArticle: QuickiGuideArticle,
  faqs: QUICKI_FAQS,
  countryRules: null,
};
