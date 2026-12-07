import type { ToolPageDetail } from '@/tools/page-detail';
import { ChordProgressionGuideArticle } from './ChordProgressionGuideArticle';
import { PROG_FAQS, PROG_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Generate diatonic chord progressions from Roman numerals in any major or minor key—or build your own pattern.',
  asideAriaLabel: 'Interactive Chord Progression Generator',
  tocItems: PROG_TOC_ITEMS,
  GuideArticle: ChordProgressionGuideArticle,
  faqs: PROG_FAQS,
  countryRules: null,
};
