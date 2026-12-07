import type { ToolPageDetail } from '@/tools/page-detail';
import { PalletGuideArticle } from './PalletGuideArticle';
import { PALLET_FAQS, PALLET_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate how many packages fit on a pallet from footprint, max load height, and package sides—with orientation search, a practical packing heuristic, optional weight limits, and a layer preview.',
  asideAriaLabel: 'Interactive Pallet Calculator',
  tocItems: PALLET_TOC_ITEMS,
  GuideArticle: PalletGuideArticle,
  faqs: PALLET_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

