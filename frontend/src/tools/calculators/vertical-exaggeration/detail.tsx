import type { ToolPageDetail } from '@/tools/page-detail';
import { VerticalExaggerationGuideArticle } from './VerticalExaggerationGuideArticle';
import { VE_FAQS, VE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Parse vertical and horizontal map scales as fractions or decimals, then compute VE = VS/HS with exaggeration, equal, or compression interpretation.',
  asideAriaLabel: 'Interactive Vertical Exaggeration Calculator',
  tocItems: VE_TOC_ITEMS,
  GuideArticle: VerticalExaggerationGuideArticle,
  faqs: VE_FAQS,
  countryRules: null,
};
