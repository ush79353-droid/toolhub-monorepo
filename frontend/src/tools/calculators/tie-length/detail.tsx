import type { ToolPageDetail } from '@/tools/page-detail';
import { TieLengthGuideArticle } from './TieLengthGuideArticle';
import { TIE_LENGTH_FAQS, TIE_LENGTH_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate necktie length from height, collar size, and knot style — with optional torso measurements and standard vs extra-long guidance.',
  asideAriaLabel: 'Interactive Tie Length Calculator',
  tocItems: TIE_LENGTH_TOC_ITEMS,
  GuideArticle: TieLengthGuideArticle,
  faqs: TIE_LENGTH_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

