import type { ToolPageDetail } from '@/tools/page-detail';
import { GduGuideArticle } from './GduGuideArticle';
import { GDU_FAQS, GDU_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate daily growing degree units from high/low temperatures and crop thresholds.',
  asideAriaLabel: 'Interactive GDU Calculator',
  tocItems: GDU_TOC,
  GuideArticle: GduGuideArticle,
  faqs: GDU_FAQS,
  countryRules: null,
};
