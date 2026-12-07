import type { ToolPageDetail } from '@/tools/page-detail';
import { MayanCalendarGuideArticle } from './MayanCalendarGuideArticle';
import { MAYAN_FAQS, MAYAN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert any Gregorian date into Maya Long Count, Tzolk’in, Haab’, and Calendar Round using the GMT correlation (584283) by default.',
  asideAriaLabel: 'Interactive Mayan Calendar Converter',
  tocItems: MAYAN_TOC_ITEMS,
  GuideArticle: MayanCalendarGuideArticle,
  faqs: MAYAN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

