import type { ToolPageDetail } from '@/tools/page-detail';
import { AgeToBirthdayGuideArticle } from './AgeToBirthdayGuideArticle';
import { ATB_FAQS, ATB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Welcome to the Age to Birthday Calculator — find a date of birth from age, or exact age from a birthday, on any reference date.',
  asideAriaLabel: 'Interactive Age to Birthday Calculator',
  tocItems: ATB_TOC_ITEMS,
  GuideArticle: AgeToBirthdayGuideArticle,
  faqs: ATB_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
