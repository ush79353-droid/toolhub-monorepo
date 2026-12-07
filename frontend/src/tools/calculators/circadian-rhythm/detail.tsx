import type { ToolPageDetail } from '@/tools/page-detail';
import { CircadianGuideArticle } from './CircadianGuideArticle';
import { CIRCADIAN_FAQS, CIRCADIAN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Suggest bedtimes from a target wake time using sleep-cycle lengths and fall-asleep latency. Sleep-timing arithmetic — not a circadian-phase measurement.',
  asideAriaLabel: 'Interactive Circadian Rhythm Calculator',
  tocItems: CIRCADIAN_TOC_ITEMS,
  GuideArticle: CircadianGuideArticle,
  faqs: CIRCADIAN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

