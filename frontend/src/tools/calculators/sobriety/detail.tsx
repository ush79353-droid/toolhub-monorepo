import type { ToolPageDetail } from '@/tools/page-detail';
import { SobrietyGuideArticle } from './SobrietyGuideArticle';
import { SOBRIETY_FAQS, SOBRIETY_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Measure how long you have been sober in calendar years, months, and days.',
  asideAriaLabel: 'Interactive Sobriety calculator',
  tocItems: SOBRIETY_TOC_ITEMS,
  GuideArticle: SobrietyGuideArticle,
  faqs: SOBRIETY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

