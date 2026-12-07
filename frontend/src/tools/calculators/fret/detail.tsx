import type { ToolPageDetail } from '@/tools/page-detail';
import { FretGuideArticle } from './FretGuideArticle';
import { FRET_FAQS, FRET_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate equal-tempered fret positions from any scale length in inches, millimeters, or centimeters.',
  asideAriaLabel: 'Interactive Fret Calculator',
  tocItems: FRET_TOC_ITEMS,
  GuideArticle: FretGuideArticle,
  faqs: FRET_FAQS,
  countryRules: null,
};
