import type { ToolPageDetail } from '@/tools/page-detail';
import { LilleGuideArticle } from './LilleGuideArticle';
import { LILLE_FAQS, LILLE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute the Louvet Lille score from age, PT, creatinine, albumin, and day-0/day-7 bilirubin. Educational prognostic model for severe alcohol-associated hepatitis on corticosteroids — not a treatment plan.',
  asideAriaLabel: 'Interactive Lille Score Calculator',
  tocItems: LILLE_TOC_ITEMS,
  GuideArticle: LilleGuideArticle,
  faqs: LILLE_FAQS,
  countryRules: null,
};
