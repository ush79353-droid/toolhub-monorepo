import type { ToolPageDetail } from '@/tools/page-detail';
import { MinutesBetweenTwoTimesGuideArticle } from './MinutesBetweenTwoTimesGuideArticle';
import { MBTT_FAQS, MBTT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the total minutes between two clock times—including overnight spans and seconds.',
  asideAriaLabel: 'Interactive Minutes Between Two Times Calculator',
  tocItems: MBTT_TOC_ITEMS,
  GuideArticle: MinutesBetweenTwoTimesGuideArticle,
  faqs: MBTT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

