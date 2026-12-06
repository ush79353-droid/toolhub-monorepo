import type { ToolPageDetail } from '@/tools/page-detail';
import { BeamLoadGuideArticle } from './BeamLoadGuideArticle';
import { BEAM_LOAD_FAQS, BEAM_LOAD_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate simply-supported beam reactions RA and RB from point loads. Educational statics worksheet.',
  asideAriaLabel: 'Interactive Beam Load Calculator',
  tocItems: BEAM_LOAD_TOC,
  GuideArticle: BeamLoadGuideArticle,
  faqs: BEAM_LOAD_FAQS,
  countryRules: null,
};
