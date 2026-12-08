import type { ToolPageDetail } from '@/tools/page-detail';
import { TapWaterGuideArticle } from './TapWaterGuideArticle';
import { TAP_WATER_FAQS, TAP_WATER_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compare tap versus bottled drinking-water costs in PKR and estimate multi-year savings.',
  asideAriaLabel: 'Interactive Tap Water Calculator',
  tocItems: TAP_WATER_TOC,
  GuideArticle: TapWaterGuideArticle,
  faqs: TAP_WATER_FAQS,
  countryRules: null,
};
