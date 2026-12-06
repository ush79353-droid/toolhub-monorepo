import type { ToolPageDetail } from '@/tools/page-detail';
import { AftGuideArticle } from './AftGuideArticle';
import { AFT_FAQS, AFT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the Army Fitness Test with General (300) or Combat (350) standards using the official age-banded tables effective 1 June 2025. Educational only.',
  asideAriaLabel: 'Interactive AFT Calculator',
  tocItems: [...AFT_TOC_ITEMS],
  GuideArticle: AftGuideArticle,
  faqs: [...AFT_FAQS],
  countryRules: null,
};
