import type { ToolPageDetail } from '@/tools/page-detail';
import { KoreanAgeGuideArticle } from './KoreanAgeGuideArticle';
import { KA_FAQS, KA_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate traditional Korean age from your birth year or current international age—and see how it differs from legal international age.',
  asideAriaLabel: 'Interactive Korean Age Calculator',
  tocItems: KA_TOC_ITEMS,
  GuideArticle: KoreanAgeGuideArticle,
  faqs: KA_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

