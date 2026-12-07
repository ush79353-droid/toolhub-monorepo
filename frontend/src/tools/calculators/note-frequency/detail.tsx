import type { ToolPageDetail } from '@/tools/page-detail';
import { NoteFrequencyGuideArticle } from './NoteFrequencyGuideArticle';
import { NF_FAQS, NF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find the equal-temperament frequency and wavelength of any note in scientific pitch notation (A4 = 440 Hz).',
  asideAriaLabel: 'Interactive Note Frequency Calculator',
  tocItems: NF_TOC_ITEMS,
  GuideArticle: NoteFrequencyGuideArticle,
  faqs: NF_FAQS,
  countryRules: null,
};
