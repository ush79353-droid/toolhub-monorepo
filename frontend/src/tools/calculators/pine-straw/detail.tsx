import type { ToolPageDetail } from '@/tools/page-detail';
import { PineStrawGuideArticle } from './PineStrawGuideArticle';
import { PINE_STRAW_FAQS, PINE_STRAW_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate pine straw bales from bed dimensions and coverage per bale.',
  asideAriaLabel: 'Interactive Pine Straw Calculator',
  tocItems: PINE_STRAW_TOC,
  GuideArticle: PineStrawGuideArticle,
  faqs: PINE_STRAW_FAQS,
  countryRules: null,
};
