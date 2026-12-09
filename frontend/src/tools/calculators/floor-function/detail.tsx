import type { ToolPageDetail } from '@/tools/page-detail';
import { FloorFunctionGuideArticle } from './FloorFunctionGuideArticle';
import { FF_FAQS, FF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find ⌊x⌋ — the greatest integer ≤ x — with steps, inequality check, and a staircase graph.',
  asideAriaLabel: 'Interactive Floor Function Calculator',
  tocItems: FF_TOC_ITEMS,
  GuideArticle: FloorFunctionGuideArticle,
  faqs: FF_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
