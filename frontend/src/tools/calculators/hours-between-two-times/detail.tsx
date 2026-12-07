import type { ToolPageDetail } from '@/tools/page-detail';
import { HoursBetweenTwoTimesGuideArticle } from './HoursBetweenTwoTimesGuideArticle';
import { HBTT_FAQS, HBTT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the hours, minutes, and seconds between two clock times—including overnight spans.',
  asideAriaLabel: 'Interactive Hours Between Two Times Calculator',
  tocItems: HBTT_TOC_ITEMS,
  GuideArticle: HoursBetweenTwoTimesGuideArticle,
  faqs: HBTT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

