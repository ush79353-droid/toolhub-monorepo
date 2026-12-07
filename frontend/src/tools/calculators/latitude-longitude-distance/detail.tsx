import type { ToolPageDetail } from '@/tools/page-detail';
import { LatLonDistanceGuideArticle } from './LatLonDistanceGuideArticle';
import { LL_FAQS, LL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate great-circle distance between two latitude/longitude points in decimal degrees or DMS—spherical Haversine, not driving distance.',
  asideAriaLabel: 'Interactive Latitude Longitude Distance Calculator',
  tocItems: LL_TOC_ITEMS,
  GuideArticle: LatLonDistanceGuideArticle,
  faqs: LL_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

