import type { ToolPageDetail } from '@/tools/page-detail';
import { BeamDeflectionGuideArticle } from './BeamDeflectionGuideArticle';
import { BEAM_DEFLECTION_FAQS, BEAM_DEFLECTION_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate maximum elastic beam deflection for simply-supported and cantilever load cases. Educational structural worksheet.',
  asideAriaLabel: 'Interactive Beam Deflection Calculator',
  tocItems: BEAM_DEFLECTION_TOC,
  GuideArticle: BeamDeflectionGuideArticle,
  faqs: BEAM_DEFLECTION_FAQS,
  countryRules: null,
};
