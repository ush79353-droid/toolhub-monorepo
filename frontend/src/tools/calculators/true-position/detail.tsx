import type { ToolPageDetail } from '@/tools/page-detail';
import { TruePositionGuideArticle } from './TruePositionGuideArticle';
import { TRUE_POSITION_FAQS, TRUE_POSITION_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Check GD&T true position variation against diametrical tolerance with MMC/LMC bonus.',
  asideAriaLabel: 'Interactive True Position Calculator',
  tocItems: TRUE_POSITION_TOC,
  GuideArticle: TruePositionGuideArticle,
  faqs: TRUE_POSITION_FAQS,
  countryRules: null,
};
