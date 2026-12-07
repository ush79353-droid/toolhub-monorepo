import type { ToolPageDetail } from '@/tools/page-detail';
import { BulbSpacingGuideArticle } from './BulbSpacingGuideArticle';
import { BULB_SPACING_FAQS, BULB_SPACING_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate how many flower bulbs fit in a bed using rectangular or triangular spacing.',
  asideAriaLabel: 'Interactive Bulb Spacing Calculator',
  tocItems: BULB_SPACING_TOC,
  GuideArticle: BulbSpacingGuideArticle,
  faqs: BULB_SPACING_FAQS,
  countryRules: null,
};
