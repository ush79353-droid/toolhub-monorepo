import type { ToolPageDetail } from '@/tools/page-detail';
import { GrainConversionGuideArticle } from './GrainConversionGuideArticle';
import { GRAIN_CONVERSION_FAQS, GRAIN_CONVERSION_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert commodity mass to bushels using standard kg-per-bushel weights.',
  asideAriaLabel: 'Interactive Grain Conversion Calculator',
  tocItems: GRAIN_CONVERSION_TOC,
  GuideArticle: GrainConversionGuideArticle,
  faqs: GRAIN_CONVERSION_FAQS,
  countryRules: null,
};
