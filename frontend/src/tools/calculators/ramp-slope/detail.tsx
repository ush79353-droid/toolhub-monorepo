import type { ToolPageDetail } from '@/tools/page-detail';
import { RampSlopeGuideArticle } from './RampSlopeGuideArticle';
import { RAMP_SLOPE_FAQS, RAMP_SLOPE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate ramp slope angle, grade, run, and length with ADA-style ratio presets. Educational reference only.',
  asideAriaLabel: 'Interactive Ramp Slope Calculator',
  tocItems: RAMP_SLOPE_TOC,
  GuideArticle: RampSlopeGuideArticle,
  faqs: RAMP_SLOPE_FAQS,
  countryRules: null,
};
