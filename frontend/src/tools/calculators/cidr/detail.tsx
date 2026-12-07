import type { ToolPageDetail } from '@/tools/page-detail';
import { CidrGuideArticle } from './CidrGuideArticle';
import { CIDR_FAQS, CIDR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert CIDR to IP range details—or decompose an IP range into the smallest exact set of IPv4 CIDR blocks—including /31 and /32.',
  asideAriaLabel: 'Interactive CIDR Calculator',
  tocItems: CIDR_TOC_ITEMS,
  GuideArticle: CidrGuideArticle,
  faqs: CIDR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

