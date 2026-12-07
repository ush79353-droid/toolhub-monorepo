import type { ToolPageDetail } from '@/tools/page-detail';
import { ChordFinderGuideArticle } from './ChordFinderGuideArticle';
import { FINDER_FAQS, FINDER_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Enter the notes you hear or play and identify possible chord names—including inversions and enharmonic spellings.',
  asideAriaLabel: 'Interactive Chord Finder',
  tocItems: FINDER_TOC_ITEMS,
  GuideArticle: ChordFinderGuideArticle,
  faqs: FINDER_FAQS,
  countryRules: null,
};
