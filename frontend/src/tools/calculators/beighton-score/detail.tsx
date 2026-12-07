import type { ToolPageDetail } from '@/tools/page-detail';
import { BeightonGuideArticle } from './BeightonGuideArticle';
import { BEIGHTON_FAQS, BEIGHTON_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score nine Beighton joint-mobility maneuvers (0–9). Educational screen only — age-dependent thresholds vary; not a diagnosis of hypermobility syndromes.',
  asideAriaLabel: 'Interactive Beighton Score Calculator',
  tocItems: BEIGHTON_TOC_ITEMS,
  GuideArticle: BeightonGuideArticle,
  faqs: BEIGHTON_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

