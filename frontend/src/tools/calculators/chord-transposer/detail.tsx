import type { ToolPageDetail } from '@/tools/page-detail';
import { ChordTransposerGuideArticle } from './ChordTransposerGuideArticle';
import { CT_FAQS, CT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Transpose any chord by a musical interval or destination key—every tone moves together while quality stays intact.',
  asideAriaLabel: 'Interactive Chord Transposer',
  tocItems: CT_TOC_ITEMS,
  GuideArticle: ChordTransposerGuideArticle,
  faqs: CT_FAQS,
  countryRules: null,
};
