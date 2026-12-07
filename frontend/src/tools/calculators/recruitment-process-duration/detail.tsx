import type { ToolPageDetail } from '@/tools/page-detail';
import { RecruitmentGuideArticle } from './RecruitmentGuideArticle';
import { RPD_FAQS, RPD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate screening, interview, and offer-discussion hours—and stage-specific per-person workload—for hiring plans.',
  asideAriaLabel: 'Interactive Recruitment Process Duration Calculator',
  tocItems: RPD_TOC_ITEMS,
  GuideArticle: RecruitmentGuideArticle,
  faqs: RPD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

