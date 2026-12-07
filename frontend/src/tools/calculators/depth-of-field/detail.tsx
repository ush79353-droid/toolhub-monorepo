import type { ToolPageDetail } from '@/tools/page-detail';
import { DepthOfFieldGuideArticle } from './DepthOfFieldGuideArticle';
import { DOF_FAQS, DOF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate near and far focus limits, total depth of field, and hyperfocal distance from sensor CoC, focal length, aperture, and subject distance.',
  asideAriaLabel: 'Interactive Depth of Field Calculator',
  tocItems: DOF_TOC_ITEMS,
  GuideArticle: DepthOfFieldGuideArticle,
  faqs: DOF_FAQS,
  countryRules: null,
};
