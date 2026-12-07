import type { ToolPageDetail } from '@/tools/page-detail';
import { EasterGuideArticle } from './EasterGuideArticle';
import { EASTER_FAQS, EASTER_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find Western Gregorian Easter Sunday for any year using the Meeus/Jones/Butcher computus—not Orthodox Easter.',
  asideAriaLabel: 'Interactive Easter Calculator',
  tocItems: EASTER_TOC_ITEMS,
  GuideArticle: EasterGuideArticle,
  faqs: EASTER_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

