import type { ToolPageDetail } from '@/tools/page-detail';
import { ChordInversionGuideArticle } from './ChordInversionGuideArticle';
import { INV_FAQS, INV_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Explore root position and inverted voicings for triads, sevenths, and extended chords—with bass notes, slash chords, and figured bass.',
  asideAriaLabel: 'Interactive Chord Inversion Calculator',
  tocItems: INV_TOC_ITEMS,
  GuideArticle: ChordInversionGuideArticle,
  faqs: INV_FAQS,
  countryRules: null,
};
