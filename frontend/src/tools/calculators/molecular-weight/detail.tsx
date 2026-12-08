import type { ToolPageDetail } from '@/tools/page-detail';
import { MolecularWeightGuideArticle } from './MolecularWeightGuideArticle';
import { MW_FAQS, MW_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Enter or select a molecular formula to calculate molecular weight (molar mass) from standard atomic weights.',
  asideAriaLabel: 'Interactive Molecular Weight Calculator',
  tocItems: MW_TOC_ITEMS,
  GuideArticle: MolecularWeightGuideArticle,
  faqs: MW_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
