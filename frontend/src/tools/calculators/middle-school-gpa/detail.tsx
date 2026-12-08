import type { ToolPageDetail } from '@/tools/page-detail';
import { MiddleSchoolGpaGuideArticle } from './MiddleSchoolGpaGuideArticle';
import { MS_GPA_FAQS, MS_GPA_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate middle school GPA from letter grades with optional credits and cumulative GPA — default A+=4.3 map is illustrative; confirm your school’s scale.',
  asideAriaLabel: 'Interactive Middle School GPA Calculator',
  tocItems: MS_GPA_TOC_ITEMS,
  GuideArticle: MiddleSchoolGpaGuideArticle,
  faqs: MS_GPA_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
