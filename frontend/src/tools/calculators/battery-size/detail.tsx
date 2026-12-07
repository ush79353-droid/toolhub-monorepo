import type { ToolPageDetail } from '@/tools/page-detail';
import { BatterySizeGuideArticle } from './BatterySizeGuideArticle';
import { BS_FAQS, BS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Size lead-acid or lithium-ion battery capacity from application load, voltage, required duration, and reserve percentage—with clear Ah results.',
  asideAriaLabel: 'Interactive Battery Size Calculator',
  tocItems: BS_TOC_ITEMS,
  GuideArticle: BatterySizeGuideArticle,
  faqs: BS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

