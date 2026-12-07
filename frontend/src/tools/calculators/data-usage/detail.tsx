import type { ToolPageDetail } from '@/tools/page-detail';
import { DataUsageGuideArticle } from './DataUsageGuideArticle';
import { DATA_USAGE_FAQS, DATA_USAGE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate daily and monthly internet usage for streaming, gaming, social media, downloads, and connected devices—then compare plans and costs.',
  asideAriaLabel: 'Interactive Data Usage Calculator',
  tocItems: DATA_USAGE_TOC_ITEMS,
  GuideArticle: DataUsageGuideArticle,
  faqs: DATA_USAGE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

