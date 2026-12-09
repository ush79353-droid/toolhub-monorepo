import type { ToolPageDetail } from '@/tools/page-detail';
import { AverageGuideArticle } from './AverageGuideArticle';
import { AVG_FAQS, AVG_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the arithmetic mean of a list of numbers — sum, count, min, max, and step-by-step x̄ = Sum / Count.',
  asideAriaLabel: 'Interactive Average Calculator',
  tocItems: AVG_TOC_ITEMS,
  GuideArticle: AverageGuideArticle,
  faqs: AVG_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
