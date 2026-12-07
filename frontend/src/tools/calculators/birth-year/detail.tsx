import type { ToolPageDetail } from '@/tools/page-detail';
import { BirthYearGuideArticle } from './BirthYearGuideArticle';
import { BIRTH_YEAR_FAQS, BIRTH_YEAR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate a birth year from age, a reference date, and birthday status.',
  asideAriaLabel: 'Interactive Birth Year Calculator',
  tocItems: BIRTH_YEAR_TOC_ITEMS,
  GuideArticle: BirthYearGuideArticle,
  faqs: BIRTH_YEAR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

