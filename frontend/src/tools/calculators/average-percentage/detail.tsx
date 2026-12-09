import type { ToolPageDetail } from '@/tools/page-detail';
import { AveragePercentageGuideArticle } from './AveragePercentageGuideArticle';
import { AVG_PCT_FAQS, AVG_PCT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the average of multiple percentages quickly and accurately. Enter percentage values, choose a simple or weighted average, and get the result instantly.',
  asideAriaLabel: 'Interactive Average Percentage Calculator',
  tocItems: AVG_PCT_TOC_ITEMS,
  GuideArticle: AveragePercentageGuideArticle,
  faqs: AVG_PCT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
