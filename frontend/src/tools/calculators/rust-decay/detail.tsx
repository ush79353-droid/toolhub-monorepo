import type { ToolPageDetail } from '@/tools/page-detail';
import { RustDecayGuideArticle } from './RustDecayGuideArticle';
import { RD_FAQS, RD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate remaining Rust structure decay from building material and current health—with clear notes that real timers depend on Tool Cupboard upkeep and server settings.',
  asideAriaLabel: 'Interactive Rust Decay Calculator',
  tocItems: RD_TOC_ITEMS,
  GuideArticle: RustDecayGuideArticle,
  faqs: RD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

