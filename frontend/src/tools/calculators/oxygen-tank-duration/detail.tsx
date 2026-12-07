import type { ToolPageDetail } from '@/tools/page-detail';
import { OxygenTankDurationGuideArticle } from './OxygenTankDurationGuideArticle';
import { O2_FAQS, O2_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate continuous-flow oxygen cylinder duration from tank size, gauge pressure, and prescribed LPM—planning aid only, not medical advice.',
  asideAriaLabel: 'Interactive Oxygen Tank Duration Calculator',
  tocItems: O2_TOC_ITEMS,
  GuideArticle: OxygenTankDurationGuideArticle,
  faqs: O2_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

