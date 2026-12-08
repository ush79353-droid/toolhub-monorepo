import type { ToolPageDetail } from '@/tools/page-detail';
import { BooksVsEbooksGuideArticle } from './BooksVsEbooksGuideArticle';
import { BOOKS_VS_EBOOKS_FAQS, BOOKS_VS_EBOOKS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compare paper vs e-reader carbon footprints over a device lifetime.',
  asideAriaLabel: 'Interactive Books vs e-Books Calculator',
  tocItems: BOOKS_VS_EBOOKS_TOC,
  GuideArticle: BooksVsEbooksGuideArticle,
  faqs: BOOKS_VS_EBOOKS_FAQS,
  countryRules: null,
};
