import type { ToolPageDetail } from '@/tools/page-detail';
import { SocialMediaTimeAlternativesGuideArticle } from './SocialMediaTimeAlternativesGuideArticle';
import { SOCIAL_MEDIA_FAQS, SOCIAL_MEDIA_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate how social media time adds up and explore reading, fitness, language, music, and other alternatives—without treating every scroll as wasted.',
  asideAriaLabel: 'Interactive Social Media Time Alternatives Calculator',
  tocItems: SOCIAL_MEDIA_TOC_ITEMS,
  GuideArticle: SocialMediaTimeAlternativesGuideArticle,
  faqs: SOCIAL_MEDIA_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

