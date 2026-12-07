import type { ToolPageDetail } from '@/tools/page-detail';
import { BabyEyeColorGuideArticle } from './BabyEyeColorGuideArticle';
import { BABY_EYE_FAQS, BABY_EYE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational baby eye-color probabilities from a simplified 3-allele Mendelian model — not a genetic test.',
  asideAriaLabel: 'Interactive Baby Eye Color Calculator',
  tocItems: BABY_EYE_TOC_ITEMS,
  GuideArticle: BabyEyeColorGuideArticle,
  faqs: BABY_EYE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

