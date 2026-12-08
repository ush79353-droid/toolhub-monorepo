import type { ToolPageDetail } from '@/tools/page-detail';
import { GraduationYearGuideArticle } from './GraduationYearGuideArticle';
import {
  GRADUATION_YEAR_FAQS,
  GRADUATION_YEAR_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate a US K–12 high school graduation year from starting grade and school-year begin year — confirm local graduation requirements.',
  asideAriaLabel: 'Interactive Graduation Year Calculator',
  tocItems: GRADUATION_YEAR_TOC_ITEMS,
  GuideArticle: GraduationYearGuideArticle,
  faqs: GRADUATION_YEAR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
