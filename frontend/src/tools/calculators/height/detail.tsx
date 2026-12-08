import type { ToolPageDetail } from '@/tools/page-detail';
import { HeightGuideArticle } from './HeightGuideArticle';
import { HEIGHT_FAQS, HEIGHT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate a child’s potential adult height from parental heights (mid-parental method), with a US↔metric height converter — educational only, not a clinical growth prediction.',
  asideAriaLabel: 'Interactive Height Calculator',
  tocItems: HEIGHT_TOC_ITEMS,
  GuideArticle: HeightGuideArticle,
  faqs: HEIGHT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
