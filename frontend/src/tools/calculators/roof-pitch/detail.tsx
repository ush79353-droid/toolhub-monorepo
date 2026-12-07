import type { ToolPageDetail } from '@/tools/page-detail';
import { RoofPitchGuideArticle } from './RoofPitchGuideArticle';
import { ROOF_PITCH_FAQS, ROOF_PITCH_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert roof pitch among rise, run, rafter length, degrees, percent, and x:12.',
  asideAriaLabel: 'Interactive Roof Pitch Calculator',
  tocItems: ROOF_PITCH_TOC,
  GuideArticle: RoofPitchGuideArticle,
  faqs: ROOF_PITCH_FAQS,
  countryRules: null,
};
