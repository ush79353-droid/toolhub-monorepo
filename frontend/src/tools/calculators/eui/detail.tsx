import type { ToolPageDetail } from '@/tools/page-detail';
import { EuiGuideArticle } from './EuiGuideArticle';
import { EUI_FAQS, EUI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate building Energy Use Intensity from annual energy and floor area—with metric/imperial conversions, optional comparisons, and target-EUI savings estimates.',
  asideAriaLabel: 'Interactive EUI Calculator – Energy Use Intensity',
  tocItems: EUI_TOC_ITEMS,
  GuideArticle: EuiGuideArticle,
  faqs: EUI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

