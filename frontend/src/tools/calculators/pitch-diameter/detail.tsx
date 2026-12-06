import type { ToolPageDetail } from '@/tools/page-detail';
import { PitchDiameterGuideArticle } from './PitchDiameterGuideArticle';
import { PITCH_DIAMETER_FAQS, PITCH_DIAMETER_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate ISO metric pitch diameter and tolerance limits for external and internal threads. Educational estimate only.',
  asideAriaLabel: 'Interactive Pitch Diameter Calculator',
  tocItems: PITCH_DIAMETER_TOC,
  GuideArticle: PitchDiameterGuideArticle,
  faqs: PITCH_DIAMETER_FAQS,
  countryRules: null,
};
