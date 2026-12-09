import type { ToolPageDetail } from '@/tools/page-detail';
import { PercentageChangeGuideArticle } from './PercentageChangeGuideArticle';
import { PC_FAQS, PC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Measure how much a value increased or decreased relative to its original amount — plus difference, reverse, and final-value helpers.',
  asideAriaLabel: 'Interactive Percentage Change Calculator',
  tocItems: PC_TOC_ITEMS,
  GuideArticle: PercentageChangeGuideArticle,
  faqs: PC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
