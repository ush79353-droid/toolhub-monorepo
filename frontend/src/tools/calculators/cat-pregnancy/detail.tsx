import type { ToolPageDetail } from '@/tools/page-detail';
import { CatPregnancyGuideArticle } from './CatPregnancyGuideArticle';
import { CAT_PREGNANCY_FAQS, CAT_PREGNANCY_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate kitten due date from mating day (about 63 days) — educational calendar only.',
  asideAriaLabel: 'Interactive Cat Pregnancy Calculator',
  tocItems: CAT_PREGNANCY_TOC,
  GuideArticle: CatPregnancyGuideArticle,
  faqs: CAT_PREGNANCY_FAQS,
  countryRules: null,
};
