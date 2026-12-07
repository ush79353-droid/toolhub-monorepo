import type { ToolPageDetail } from '@/tools/page-detail';
import { GravelDrivewayGuideArticle } from './GravelDrivewayGuideArticle';
import { GRAVEL_DRIVEWAY_FAQS, GRAVEL_DRIVEWAY_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate crushed stone volume, weight, and material cost for a gravel driveway.',
  asideAriaLabel: 'Interactive Gravel Driveway Calculator',
  tocItems: GRAVEL_DRIVEWAY_TOC,
  GuideArticle: GravelDrivewayGuideArticle,
  faqs: GRAVEL_DRIVEWAY_FAQS,
  countryRules: null,
};
