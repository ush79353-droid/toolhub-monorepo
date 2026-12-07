import type { ToolPageDetail } from '@/tools/page-detail';
import { SiderealTimeGuideArticle } from './SiderealTimeGuideArticle';
import { ST_FAQS, ST_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate Greenwich and local sidereal time using date, time, and geographic coordinates.',
  asideAriaLabel: 'Interactive Sidereal Time Calculator',
  tocItems: ST_TOC_ITEMS,
  GuideArticle: SiderealTimeGuideArticle,
  faqs: ST_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

