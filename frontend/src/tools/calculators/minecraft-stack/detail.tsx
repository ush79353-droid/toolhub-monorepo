import type { ToolPageDetail } from '@/tools/page-detail';
import { MinecraftStackGuideArticle } from './MinecraftStackGuideArticle';
import { MS_FAQS, MS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert Minecraft item counts into full stacks, leftovers, and inventory slots—or reverse stacks back into total items—with 64 / 16 / 1 presets.',
  asideAriaLabel: 'Interactive Minecraft Stack Calculator',
  tocItems: MS_TOC_ITEMS,
  GuideArticle: MinecraftStackGuideArticle,
  faqs: MS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

