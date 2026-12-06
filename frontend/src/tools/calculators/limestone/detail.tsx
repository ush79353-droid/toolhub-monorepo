import type { ToolPageDetail } from '@/tools/page-detail';
import { LimestoneGuideArticle } from './LimestoneGuideArticle';
import { LIMESTONE_FAQS, LIMESTONE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate limestone volume, weight, and optional PKR cost for driveways and beds.',
  asideAriaLabel: 'Interactive Limestone Calculator',
  tocItems: LIMESTONE_TOC,
  GuideArticle: LimestoneGuideArticle,
  faqs: LIMESTONE_FAQS,
  countryRules: null,
};
