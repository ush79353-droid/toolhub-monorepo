import type { ToolPageDetail } from '@/tools/page-detail';
import { BirdsmouthCutGuideArticle } from './BirdsmouthCutGuideArticle';
import { BIRDSMOUTH_CUT_FAQS, BIRDSMOUTH_CUT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Lay out birdsmouth seat and heel cuts from building width, pitch, and overhang.',
  asideAriaLabel: 'Interactive Birdsmouth Cut Calculator',
  tocItems: BIRDSMOUTH_CUT_TOC,
  GuideArticle: BirdsmouthCutGuideArticle,
  faqs: BIRDSMOUTH_CUT_FAQS,
  countryRules: null,
};
