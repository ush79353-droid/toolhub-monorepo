import type { ToolPageDetail } from '@/tools/page-detail';
import { FramingGuideArticle } from './FramingGuideArticle';
import { FRAMING_FAQS, FRAMING_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate wall studs from length and OC spacing, with optional waste and PKR cost. Educational estimate only.',
  asideAriaLabel: 'Interactive Framing Calculator',
  tocItems: FRAMING_TOC,
  GuideArticle: FramingGuideArticle,
  faqs: FRAMING_FAQS,
  countryRules: null,
};
