import type { ToolPageDetail } from '@/tools/page-detail';
import { DateOfBirthGuideArticle } from './DateOfBirthGuideArticle';
import { DATE_OF_BIRTH_FAQS, DATE_OF_BIRTH_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate your age in years, months, and days or estimate your date of birth using your age.',
  asideAriaLabel: 'Interactive Date of Birth Calculator',
  tocItems: DATE_OF_BIRTH_TOC_ITEMS,
  GuideArticle: DateOfBirthGuideArticle,
  faqs: DATE_OF_BIRTH_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

