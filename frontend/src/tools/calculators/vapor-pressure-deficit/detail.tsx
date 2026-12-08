import type { ToolPageDetail } from '@/tools/page-detail';
import { VaporPressureDeficitGuideArticle } from './VaporPressureDeficitGuideArticle';
import { VPD_FAQS, VPD_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate air or canopy vapor pressure deficit (VPD) in kilopascals.',
  asideAriaLabel: 'Interactive Vapor Pressure Deficit Calculator',
  tocItems: VPD_TOC,
  GuideArticle: VaporPressureDeficitGuideArticle,
  faqs: VPD_FAQS,
  countryRules: null,
};
