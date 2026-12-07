import type { ToolPageDetail } from '@/tools/page-detail';
import { IpAddressGuideArticle } from './IpAddressGuideArticle';
import { IP_FAQS, IP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert IPv4 and IPv6 addresses between standard, binary, hexadecimal, decimal, and octal representations—locally in the browser.',
  asideAriaLabel: 'Interactive IP Address Converter',
  tocItems: IP_TOC_ITEMS,
  GuideArticle: IpAddressGuideArticle,
  faqs: IP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

