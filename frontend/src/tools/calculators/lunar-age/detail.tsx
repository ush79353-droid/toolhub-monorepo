import type { ToolPageDetail } from '@/tools/page-detail';
import { LunarAgeGuideArticle } from './LunarAgeGuideArticle';
import { LA_FAQS, LA_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate traditional Chinese lunar age or Hijri age from your current age or date of birth—with clear calendar conventions.',
  asideAriaLabel: 'Interactive Lunar Age Calculator',
  tocItems: LA_TOC_ITEMS,
  GuideArticle: LunarAgeGuideArticle,
  faqs: LA_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

