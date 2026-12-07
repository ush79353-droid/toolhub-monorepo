import type { ToolPageDetail } from '@/tools/page-detail';
import { WhatGradeWasIInYearGuideArticle } from './WhatGradeWasIInYearGuideArticle';
import { WGY_FAQS, WGY_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find which US school grade you were in for any year—from Kindergarten through 12th Grade—using your starting grade and start year.',
  asideAriaLabel: 'Interactive What Grade Was I in Year Calculator',
  tocItems: WGY_TOC_ITEMS,
  GuideArticle: WhatGradeWasIInYearGuideArticle,
  faqs: WGY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

