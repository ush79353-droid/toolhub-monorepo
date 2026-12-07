import type { ToolPageDetail } from '@/tools/page-detail';
import { MiterAngleGuideArticle } from './MiterAngleGuideArticle';
import { MITER_ANGLE_FAQS, MITER_ANGLE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate miter cut angles for equal or unequal board widths at any joint angle.',
  asideAriaLabel: 'Interactive Miter Angle Calculator',
  tocItems: MITER_ANGLE_TOC,
  GuideArticle: MiterAngleGuideArticle,
  faqs: MITER_ANGLE_FAQS,
  countryRules: null,
};
