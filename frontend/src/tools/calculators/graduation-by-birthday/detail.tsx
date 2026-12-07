import type { ToolPageDetail } from '@/tools/page-detail';
import { GRAD_FAQS, GRAD_TOC_ITEMS } from './content';
import { GraduationByBirthdayGuideArticle } from './GraduationByBirthdayGuideArticle';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'If you have ever struggled with evaluating the graduation year, worry no more. The Graduation Calculator by Birthday helps you estimate when a student will graduate from high school based on their birthday and the selected school jurisdiction. School-entry cutoffs can shift the result by a full academic year.',
  asideAriaLabel: 'Interactive Graduation Calculator by Birthday',
  tocItems: GRAD_TOC_ITEMS,
  GuideArticle: GraduationByBirthdayGuideArticle,
  faqs: GRAD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

