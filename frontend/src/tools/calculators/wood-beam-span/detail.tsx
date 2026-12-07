import type { ToolPageDetail } from '@/tools/page-detail';
import { WoodBeamSpanGuideArticle } from './WoodBeamSpanGuideArticle';
import { WOOD_BEAM_SPAN_FAQS, WOOD_BEAM_SPAN_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Check wood beam deflection, bending, and shear under uniform load against NDS allowables.',
  asideAriaLabel: 'Interactive Wood Beam Span Calculator',
  tocItems: WOOD_BEAM_SPAN_TOC,
  GuideArticle: WoodBeamSpanGuideArticle,
  faqs: WOOD_BEAM_SPAN_FAQS,
  countryRules: null,
};
