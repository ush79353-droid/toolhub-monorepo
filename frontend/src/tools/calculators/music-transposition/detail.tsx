import type { ToolPageDetail } from '@/tools/page-detail';
import { MusicTranspositionGuideArticle } from './MusicTranspositionGuideArticle';
import { MT_FAQS, MT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Transpose one or many notes by named intervals or between keys — with octave-aware shifts and key-friendly spellings.',
  asideAriaLabel: 'Interactive Music Transposition Calculator',
  tocItems: MT_TOC_ITEMS,
  GuideArticle: MusicTranspositionGuideArticle,
  faqs: MT_FAQS,
  countryRules: null,
};
