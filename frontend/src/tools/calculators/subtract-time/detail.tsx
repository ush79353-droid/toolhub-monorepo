import type { ToolPageDetail } from '@/tools/page-detail';
import { SubtractTimeGuideArticle } from './SubtractTimeGuideArticle';
import { SUB_FAQS, SUB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Subtract two time durations and calculate the exact difference in hours, minutes, and seconds.',
  asideAriaLabel: 'Interactive Subtract Time Calculator',
  tocItems: SUB_TOC_ITEMS,
  GuideArticle: SubtractTimeGuideArticle,
  faqs: SUB_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

