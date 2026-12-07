import type { ToolPageDetail } from '@/tools/page-detail';
import { IpSubnetGuideArticle } from './IpSubnetGuideArticle';
import { SUB_FAQS, SUB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate IPv4 network, broadcast, wildcard, and host ranges from a CIDR prefix or contiguous subnet mask—including /31 and /32 special cases.',
  asideAriaLabel: 'Interactive IP Subnet Calculator',
  tocItems: SUB_TOC_ITEMS,
  GuideArticle: IpSubnetGuideArticle,
  faqs: SUB_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

