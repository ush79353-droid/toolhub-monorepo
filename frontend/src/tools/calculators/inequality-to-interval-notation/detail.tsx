import type { ToolPageDetail } from '@/tools/page-detail';
import { InequalityToIntervalGuideArticle } from './InequalityToIntervalGuideArticle';
import { IIN_FAQS, IIN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert inequalities ↔ interval notation with open/closed endpoints, unions, and a live number line.',
  asideAriaLabel: 'Interactive Inequality to Interval Notation Calculator',
  tocItems: IIN_TOC_ITEMS,
  GuideArticle: InequalityToIntervalGuideArticle,
  faqs: IIN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
