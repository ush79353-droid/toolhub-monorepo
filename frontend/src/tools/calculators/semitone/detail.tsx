import type { ToolPageDetail } from '@/tools/page-detail';
import { SemitoneGuideArticle } from './SemitoneGuideArticle';
import { ST_FAQS, ST_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Measure the signed equal-temperament distance between two frequencies in semitones and cents.',
  asideAriaLabel: 'Interactive Semitone Calculator',
  tocItems: ST_TOC_ITEMS,
  GuideArticle: SemitoneGuideArticle,
  faqs: ST_FAQS,
  countryRules: null,
};
