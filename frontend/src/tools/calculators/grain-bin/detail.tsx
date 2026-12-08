import type { ToolPageDetail } from '@/tools/page-detail';
import { GrainBinGuideArticle } from './GrainBinGuideArticle';
import { GRAIN_BIN_FAQS, GRAIN_BIN_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate grain bin volume, bushels, and weight from bin geometry and density.',
  asideAriaLabel: 'Interactive Grain Bin Calculator',
  tocItems: GRAIN_BIN_TOC,
  GuideArticle: GrainBinGuideArticle,
  faqs: GRAIN_BIN_FAQS,
  countryRules: null,
};
