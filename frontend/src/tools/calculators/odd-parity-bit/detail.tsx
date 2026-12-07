import type { ToolPageDetail } from '@/tools/page-detail';
import { ODD_PARITY_BIT_FAQS, ODD_PARITY_BIT_TOC_ITEMS } from './content';
import { OddParityBitGuideArticle } from './OddParityBitGuideArticle';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'With this tool, you can calculate the odd parity bit of a binary number and detect whether an error has occurred during message transmission. Whether you are the sender or receiver, you can generate or verify odd parity.',
  asideAriaLabel: 'Interactive Odd Parity Bit Calculator',
  tocItems: ODD_PARITY_BIT_TOC_ITEMS,
  GuideArticle: OddParityBitGuideArticle,
  faqs: ODD_PARITY_BIT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

