import type { ToolPageDetail } from '@/tools/page-detail';
import { ArchGuideArticle } from './ArchGuideArticle';
import { ARCH_FAQS, ARCH_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute circular arch radius and arc length from base (chord) and rise. Educational geometry worksheet.',
  asideAriaLabel: 'Interactive Arch Calculator',
  tocItems: ARCH_TOC,
  GuideArticle: ArchGuideArticle,
  faqs: ARCH_FAQS,
  countryRules: null,
};
