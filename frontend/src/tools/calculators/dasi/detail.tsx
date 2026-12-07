import type { ToolPageDetail } from '@/tools/page-detail';
import { DasiGuideArticle } from './DasiGuideArticle';
import { DASI_FAQS, DASI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate Duke Activity Status Index (0–58.2) from twelve yes/no activities, plus VO₂peak and METs. Educational functional-capacity estimate — not a diagnosis.',
  asideAriaLabel: 'Interactive DASI Calculator',
  tocItems: DASI_TOC_ITEMS,
  GuideArticle: DasiGuideArticle,
  faqs: DASI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

