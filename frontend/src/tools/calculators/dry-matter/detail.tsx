import type { ToolPageDetail } from '@/tools/page-detail';
import { DryMatterGuideArticle } from './DryMatterGuideArticle';
import { DRY_MATTER_FAQS, DRY_MATTER_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert pet-food guaranteed analysis to dry-matter nutrient percents.',
  asideAriaLabel: 'Interactive Dry Matter Calculator',
  tocItems: DRY_MATTER_TOC,
  GuideArticle: DryMatterGuideArticle,
  faqs: DRY_MATTER_FAQS,
  countryRules: null,
};
