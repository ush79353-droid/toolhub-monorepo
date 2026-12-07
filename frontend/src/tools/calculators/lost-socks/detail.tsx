import type { ToolPageDetail } from '@/tools/page-detail';
import { LostSocksGuideArticle } from './LostSocksGuideArticle';
import { LOST_SOCKS_FAQS, LOST_SOCKS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate socks lost during laundry, calculate your Omega Sock Loss Index, and explore replacement costs with a transparent heuristic model.',
  asideAriaLabel: 'Interactive Lost Socks Calculator',
  tocItems: LOST_SOCKS_TOC_ITEMS,
  GuideArticle: LostSocksGuideArticle,
  faqs: LOST_SOCKS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

