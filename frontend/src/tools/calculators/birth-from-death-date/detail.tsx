import type { ToolPageDetail } from '@/tools/page-detail';
import { BirthFromDeathDateGuideArticle } from './BirthFromDeathDateGuideArticle';
import {
  BIRTH_FROM_DEATH_FAQS,
  BIRTH_FROM_DEATH_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate a birth date from a death date and age in years, months, or days.',
  asideAriaLabel: 'Interactive Birth From Death Date Calculator',
  tocItems: BIRTH_FROM_DEATH_TOC_ITEMS,
  GuideArticle: BirthFromDeathDateGuideArticle,
  faqs: BIRTH_FROM_DEATH_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

