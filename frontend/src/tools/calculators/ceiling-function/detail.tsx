import type { ToolPageDetail } from '@/tools/page-detail';
import { CeilingFunctionGuideArticle } from './CeilingFunctionGuideArticle';
import { CF_FAQS, CF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find ⌈x⌉ — the smallest integer greater than or equal to x — with steps and a staircase graph.',
  asideAriaLabel: 'Interactive Ceiling Function Calculator',
  tocItems: CF_TOC_ITEMS,
  GuideArticle: CeilingFunctionGuideArticle,
  faqs: CF_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
