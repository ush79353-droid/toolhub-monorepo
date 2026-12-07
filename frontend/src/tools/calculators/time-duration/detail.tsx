import type { ToolPageDetail } from '@/tools/page-detail';
import { TimeDurationGuideArticle } from './TimeDurationGuideArticle';
import { TDUR_FAQS, TDUR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the duration between two times in hours, minutes, and seconds with this free online Time Duration Calculator.',
  asideAriaLabel: 'Interactive Time Duration Calculator',
  tocItems: TDUR_TOC_ITEMS,
  GuideArticle: TimeDurationGuideArticle,
  faqs: TDUR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

