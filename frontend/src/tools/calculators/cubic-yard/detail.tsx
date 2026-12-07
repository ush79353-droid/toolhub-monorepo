import type { ToolPageDetail } from '@/tools/page-detail';
import { CubicYardGuideArticle } from './CubicYardGuideArticle';
import { CUBIC_YARD_FAQS, CUBIC_YARD_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert solid shapes into cubic yards and optional PKR material cost.',
  asideAriaLabel: 'Interactive Cubic Yard Calculator',
  tocItems: CUBIC_YARD_TOC,
  GuideArticle: CubicYardGuideArticle,
  faqs: CUBIC_YARD_FAQS,
  countryRules: null,
};
