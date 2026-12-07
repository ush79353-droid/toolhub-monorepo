import type { ToolPageDetail } from '@/tools/page-detail';
import { WeldingGuideArticle } from './WeldingGuideArticle';
import { WELDING_FAQS, WELDING_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate fillet and butt weld joint strength from length, size, and allowable stress.',
  asideAriaLabel: 'Interactive Welding Calculator',
  tocItems: WELDING_TOC,
  GuideArticle: WeldingGuideArticle,
  faqs: WELDING_FAQS,
  countryRules: null,
};
