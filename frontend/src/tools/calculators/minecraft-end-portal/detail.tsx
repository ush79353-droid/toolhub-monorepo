import type { ToolPageDetail } from '@/tools/page-detail';
import { MinecraftEndPortalGuideArticle } from './MinecraftEndPortalGuideArticle';
import { EP_FAQS, EP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate a Minecraft stronghold from two or more Eye of Ender throws using X/Z coordinates and throw directions—with distance, bearing, and clear uncertainty guidance.',
  asideAriaLabel: 'Interactive Minecraft End Portal Finder',
  tocItems: EP_TOC_ITEMS,
  GuideArticle: MinecraftEndPortalGuideArticle,
  faqs: EP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

