import type { ToolPageDetail } from '@/tools/page-detail';
import { KeystrokesPerHourGuideArticle } from './KeystrokesPerHourGuideArticle';
import { KPH_FAQS, KPH_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert words per minute, keystrokes per minute, and keystrokes per hour with a customizable keystrokes-per-word factor, estimators, and session comparisons.',
  asideAriaLabel: 'Interactive Keystrokes per Hour Calculator',
  tocItems: KPH_TOC_ITEMS,
  GuideArticle: KeystrokesPerHourGuideArticle,
  faqs: KPH_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

