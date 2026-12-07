import type { ToolPageDetail } from '@/tools/page-detail';
import { ClockDurationGuideArticle } from './ClockDurationGuideArticle';
import { CLOCK_DURATION_FAQS, CLOCK_DURATION_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate hours, minutes, and seconds between two clock times (12- or 24-hour).',
  asideAriaLabel: 'Interactive Clock Duration Calculator',
  tocItems: CLOCK_DURATION_TOC_ITEMS,
  GuideArticle: ClockDurationGuideArticle,
  faqs: CLOCK_DURATION_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

