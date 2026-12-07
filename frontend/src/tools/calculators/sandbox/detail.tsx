import type { ToolPageDetail } from '@/tools/page-detail';
import { SandboxGuideArticle } from './SandboxGuideArticle';
import { SB_FAQS, SB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate sandbox volume, sand mass, and bag counts by shape and age-based depth—planning aid for play areas.',
  asideAriaLabel: 'Interactive Sandbox Calculator',
  tocItems: SB_TOC_ITEMS,
  GuideArticle: SandboxGuideArticle,
  faqs: SB_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

