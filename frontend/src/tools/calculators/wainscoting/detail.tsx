import type { ToolPageDetail } from '@/tools/page-detail';
import { WainscotingGuideArticle } from './WainscotingGuideArticle';
import { WAINSCOTING_FAQS, WAINSCOTING_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate wainscoting panel width, spacing, and height for shadow-box or recessed layouts. Educational only.',
  asideAriaLabel: 'Interactive Wainscoting Calculator',
  tocItems: WAINSCOTING_TOC,
  GuideArticle: WainscotingGuideArticle,
  faqs: WAINSCOTING_FAQS,
  countryRules: null,
};
