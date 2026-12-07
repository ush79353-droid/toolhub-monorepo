import type { ToolPageDetail } from '@/tools/page-detail';
import { SpindleSpacingGuideArticle } from './SpindleSpacingGuideArticle';
import { SPINDLE_SPACING_FAQS, SPINDLE_SPACING_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate deck or stair spindle count with even or centered spacing under a maximum gap. Educational estimate only.',
  asideAriaLabel: 'Interactive Spindle Spacing Calculator',
  tocItems: SPINDLE_SPACING_TOC,
  GuideArticle: SpindleSpacingGuideArticle,
  faqs: SPINDLE_SPACING_FAQS,
  countryRules: null,
};
