import type { ToolPageDetail } from '@/tools/page-detail';
import { OlgaTokarczukBooksGuideArticle } from './OlgaTokarczukBooksGuideArticle';
import { OT_FAQS, OT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan which Olga Tokarczuk books to read from your available time and reading speed.',
  asideAriaLabel: 'Interactive Olga Tokarczuk Books Calculator',
  tocItems: OT_TOC_ITEMS,
  GuideArticle: OlgaTokarczukBooksGuideArticle,
  faqs: OT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

