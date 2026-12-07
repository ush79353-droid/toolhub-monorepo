import type { ToolPageDetail } from '@/tools/page-detail';
import { NewYearsResolutionsGuideArticle } from './NewYearsResolutionsGuideArticle';
import { RESOLUTIONS_FAQS, RESOLUTIONS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan measurable New Year’s resolutions—set start and target values, pick dates, and get daily, weekly, and monthly effort plus a simple schedule.',
  asideAriaLabel: "Interactive New Year's Resolutions Calculator",
  tocItems: RESOLUTIONS_TOC_ITEMS,
  GuideArticle: NewYearsResolutionsGuideArticle,
  faqs: RESOLUTIONS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

