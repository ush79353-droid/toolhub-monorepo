import type { ToolPageDetail } from '@/tools/page-detail';
import { HouseCleaningCostGuideArticle } from './HouseCleaningCostGuideArticle';
import { HOUSE_CLEANING_FAQS, HOUSE_CLEANING_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate house cleaning costs by hourly rate, square footage, or rooms—with optional extras, supplies, fees, discounts, tax, and recurring schedules.',
  asideAriaLabel: 'Interactive House Cleaning Cost Calculator',
  tocItems: HOUSE_CLEANING_TOC_ITEMS,
  GuideArticle: HouseCleaningCostGuideArticle,
  faqs: HOUSE_CLEANING_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

