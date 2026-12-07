import type { ToolPageDetail } from '@/tools/page-detail';
import { DeadlineGuideArticle } from './DeadlineGuideArticle';
import { DEADLINE_FAQS, DEADLINE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate deadlines before or after any date. Count calendar or business days, exclude weekends and custom holidays, adjust non-working deadlines, and reverse-solve start dates—with clear counting conventions.',
  asideAriaLabel: 'Interactive Deadline Calculator',
  tocItems: DEADLINE_TOC_ITEMS,
  GuideArticle: DeadlineGuideArticle,
  faqs: DEADLINE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

