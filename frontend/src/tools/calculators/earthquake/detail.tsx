import type { ToolPageDetail } from '@/tools/page-detail';
import { EarthquakeGuideArticle } from './EarthquakeGuideArticle';
import { EQ_FAQS, EQ_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate radiated seismic energy from magnitude, compare earthquakes, and compute moment magnitude from seismic moment—educational, not predictive.',
  asideAriaLabel: 'Interactive Earthquake Calculator',
  tocItems: EQ_TOC_ITEMS,
  GuideArticle: EarthquakeGuideArticle,
  faqs: EQ_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

