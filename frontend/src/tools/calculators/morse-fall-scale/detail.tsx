import type { ToolPageDetail } from '@/tools/page-detail';
import { MorseFallScaleGuideArticle } from './MorseFallScaleGuideArticle';
import { MORSE_FAQS, MORSE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the Morse Fall Scale (0–125) for inpatient fall-risk screening. Educational nursing aid — not a diagnosis.',
  asideAriaLabel: 'Interactive Morse Fall Scale Calculator',
  tocItems: MORSE_TOC_ITEMS,
  GuideArticle: MorseFallScaleGuideArticle,
  faqs: MORSE_FAQS,
  countryRules: null,
};
