import type { ToolPageDetail } from '@/tools/page-detail';
import { TaperGuideArticle } from './TaperGuideArticle';
import { TAPER_FAQS, TAPER_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate straight taper ratio and half-angle from diameters and length. Educational estimate only.',
  asideAriaLabel: 'Interactive Taper Calculator',
  tocItems: TAPER_TOC,
  GuideArticle: TaperGuideArticle,
  faqs: TAPER_FAQS,
  countryRules: null,
};
