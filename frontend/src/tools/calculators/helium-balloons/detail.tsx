import type { ToolPageDetail } from '@/tools/page-detail';
import { HeliumBalloonsGuideArticle } from './HeliumBalloonsGuideArticle';
import { HELIUM_BALLOONS_FAQS, HELIUM_BALLOONS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate helium balloon net lift, gas volume, and how many balloons you need for a payload—with clear gross vs net buoyancy.',
  asideAriaLabel: 'Interactive Helium Balloons Calculator',
  tocItems: HELIUM_BALLOONS_TOC_ITEMS,
  GuideArticle: HeliumBalloonsGuideArticle,
  faqs: HELIUM_BALLOONS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

