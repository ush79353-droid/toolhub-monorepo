import type { ToolPageDetail } from '@/tools/page-detail';
import { PercentageOfPercentageGuideArticle } from './PercentageOfPercentageGuideArticle';
import { POP_FAQS, POP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find one percent of another, take a percent of a number, or apply two successive percentage changes — with clear steps for each operation.',
  asideAriaLabel: 'Interactive Percentage of a Percentage Calculator',
  tocItems: POP_TOC_ITEMS,
  GuideArticle: PercentageOfPercentageGuideArticle,
  faqs: POP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
