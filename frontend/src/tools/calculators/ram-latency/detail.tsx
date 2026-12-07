import type { ToolPageDetail } from '@/tools/page-detail';
import { RamLatencyGuideArticle } from './RamLatencyGuideArticle';
import { RL_FAQS, RL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert DDR CAS latency and effective data rate into nanoseconds—plus clock period, optional primary timings, and theoretical single-channel bandwidth.',
  asideAriaLabel: 'Interactive RAM Latency Calculator',
  tocItems: RL_TOC_ITEMS,
  GuideArticle: RamLatencyGuideArticle,
  faqs: RL_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

