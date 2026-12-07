import type { ToolPageDetail } from '@/tools/page-detail';
import { SocialMediaBanImpactGuideArticle } from './SocialMediaBanImpactGuideArticle';
import {
  SOCIAL_MEDIA_BAN_FAQS,
  SOCIAL_MEDIA_BAN_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate how social media restrictions or reduced screen time could affect daily habits, annual time use, and the hypothetical value of recovered time.',
  asideAriaLabel: 'Interactive Social Media Ban Impact Calculator',
  tocItems: SOCIAL_MEDIA_BAN_TOC_ITEMS,
  GuideArticle: SocialMediaBanImpactGuideArticle,
  faqs: SOCIAL_MEDIA_BAN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

