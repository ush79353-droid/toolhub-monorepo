import type { ToolPageDetail } from '@/tools/page-detail';
import { GcsGuideArticle } from './GcsGuideArticle';
import { GCS_FAQS, GCS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Adult Glasgow Coma Scale (E+V+M) — sum after all three components are assessable.',
  asideAriaLabel: 'Interactive GCS Calculator (Glasgow Coma Scale)',
  tocItems: GCS_TOC_ITEMS,
  GuideArticle: GcsGuideArticle,
  faqs: GCS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

