import type { ToolPageDetail } from '@/tools/page-detail';
import { EasiGuideArticle } from './EasiGuideArticle';
import { EASI_FAQS, EASI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute the Eczema Area and Severity Index (0–72) from four body regions. Educational severity score — not a diagnosis of eczema.',
  asideAriaLabel: 'Interactive EASI Score Calculator',
  tocItems: EASI_TOC_ITEMS,
  GuideArticle: EasiGuideArticle,
  faqs: EASI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

