import type { ToolPageDetail } from '@/tools/page-detail';
import { MoonPhaseGuideArticle } from './MoonPhaseGuideArticle';
import { MP_FAQS, MP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find the Moon phase for any date—illumination, lunar age, waxing or waning, and upcoming New and Full Moons.',
  asideAriaLabel: 'Interactive Moon Phase Calculator',
  tocItems: MP_TOC_ITEMS,
  GuideArticle: MoonPhaseGuideArticle,
  faqs: MP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

