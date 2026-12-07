import type { ToolPageDetail } from '@/tools/page-detail';
import { BidensVaccinePlanGuideArticle } from './BidensVaccinePlanGuideArticle';
import { BIDENS_VACCINE_FAQS, BIDENS_VACCINE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Archived U.S. COVID vaccination-plan article — manufacturing goals reached; live calculations retired.',
  asideAriaLabel: "Biden's Vaccine Plan archival notice",
  tocItems: BIDENS_VACCINE_TOC_ITEMS,
  GuideArticle: BidensVaccinePlanGuideArticle,
  faqs: BIDENS_VACCINE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
