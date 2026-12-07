import type { ToolPageDetail } from '@/tools/page-detail';
import { HalfBirthdayGuideArticle } from './HalfBirthdayGuideArticle';
import { HB_FAQS, HB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find your next half birthday instantly. Enter your date of birth to discover your half birthday and next birthday.',
  asideAriaLabel: 'Interactive Half Birthday Calculator',
  tocItems: HB_TOC_ITEMS,
  GuideArticle: HalfBirthdayGuideArticle,
  faqs: HB_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

