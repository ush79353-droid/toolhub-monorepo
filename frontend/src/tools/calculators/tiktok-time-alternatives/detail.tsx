import type { ToolPageDetail } from '@/tools/page-detail';
import { TikTokTimeAlternativesGuideArticle } from './TikTokTimeAlternativesGuideArticle';
import { TIKTOK_FAQS, TIKTOK_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate TikTok usage time and explore language study, activity calories, podcasts, videos, and reading alternatives.',
  asideAriaLabel: 'Interactive TikTok Time Alternatives Calculator',
  tocItems: TIKTOK_TOC_ITEMS,
  GuideArticle: TikTokTimeAlternativesGuideArticle,
  faqs: TIKTOK_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
