import type { ToolPageDetail } from '@/tools/page-detail';
import { AngleCutGuideArticle } from './AngleCutGuideArticle';
import { ANGLE_CUT_FAQS, ANGLE_CUT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find knee-brace cut angles and plank mark-offs from thickness and bracing lengths.',
  asideAriaLabel: 'Interactive Angle Cut Calculator',
  tocItems: ANGLE_CUT_TOC,
  GuideArticle: AngleCutGuideArticle,
  faqs: ANGLE_CUT_FAQS,
  countryRules: null,
};
