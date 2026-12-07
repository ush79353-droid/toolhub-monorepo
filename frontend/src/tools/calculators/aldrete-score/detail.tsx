import type { ToolPageDetail } from '@/tools/page-detail';
import { AldreteGuideArticle } from './AldreteGuideArticle';
import { ALDRETE_FAQS, ALDRETE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score postanesthetic recovery with the original 1970 Aldrete five-category form (0–10). Educational assessment only — not SpO₂-modified and not a discharge authorization.',
  asideAriaLabel: 'Interactive Aldrete Score Calculator',
  tocItems: ALDRETE_TOC_ITEMS,
  GuideArticle: AldreteGuideArticle,
  faqs: ALDRETE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

