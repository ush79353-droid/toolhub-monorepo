import type { ToolPageDetail } from '@/tools/page-detail';
import { ClassroomSpacingGuideArticle } from './ClassroomSpacingGuideArticle';
import { CLASSROOM_FAQS, CLASSROOM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate how many desks fit in a seatable classroom area under rectangular or staggered layouts, desk sizes, clearances, and center-to-center social distancing — a planning estimate, not a health certification.',
  asideAriaLabel: 'Interactive Classroom Spacing Calculator',
  tocItems: CLASSROOM_TOC_ITEMS,
  GuideArticle: ClassroomSpacingGuideArticle,
  faqs: CLASSROOM_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
