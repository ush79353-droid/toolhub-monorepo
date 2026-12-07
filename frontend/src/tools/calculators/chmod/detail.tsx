import type { ToolPageDetail } from '@/tools/page-detail';
import { ChmodGuideArticle } from './ChmodGuideArticle';
import { CHMOD_FAQS, CHMOD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Build chmod commands from Allow/Deny controls, or convert among symbolic, octal, and binary Unix permission notations—including setuid, setgid, and sticky.',
  asideAriaLabel: 'Interactive Chmod Calculator',
  tocItems: CHMOD_TOC_ITEMS,
  GuideArticle: ChmodGuideArticle,
  faqs: CHMOD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

