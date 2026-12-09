import type { ToolPageDetail } from '@/tools/page-detail';
import { IntervalNotationGuideArticle } from './IntervalNotationGuideArticle';
import { INC_FAQS, INC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert inequalities ↔ interval notation — one-sided, two-sided, and compound AND/OR — with a live number line.',
  asideAriaLabel: 'Interactive Interval Notation Calculator',
  tocItems: INC_TOC_ITEMS,
  GuideArticle: IntervalNotationGuideArticle,
  faqs: INC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
