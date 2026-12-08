import type { ToolPageDetail } from '@/tools/page-detail';
import { DewPointGuideArticle } from './DewPointGuideArticle';
import { DEW_POINT_FAQS, DEW_POINT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve for dew point, relative humidity, or air temperature from any two of the three using the Magnus approximation.',
  asideAriaLabel: 'Interactive Dew Point Calculator',
  tocItems: DEW_POINT_TOC_ITEMS,
  GuideArticle: DewPointGuideArticle,
  faqs: DEW_POINT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
