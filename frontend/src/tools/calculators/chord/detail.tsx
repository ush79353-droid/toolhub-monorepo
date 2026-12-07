import type { ToolPageDetail } from '@/tools/page-detail';
import { ChordGuideArticle } from './ChordGuideArticle';
import { CHORD_FAQS, CHORD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Build major, minor, suspended, seventh, and extended chords from a root note—with degree formulas, intervals, and enharmonic spelling.',
  asideAriaLabel: 'Interactive Chord Calculator',
  tocItems: CHORD_TOC_ITEMS,
  GuideArticle: ChordGuideArticle,
  faqs: CHORD_FAQS,
  countryRules: null,
};
