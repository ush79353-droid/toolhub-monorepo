import type { ToolPageDetail } from '@/tools/page-detail';
import { ImageFileSizeGuideArticle } from './ImageFileSizeGuideArticle';
import { IFS_FAQS, IFS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate uncompressed image file size from width, height, and bits per pixel — with binary KiB/MiB units, optional channel modes, and print-resolution context.',
  asideAriaLabel: 'Interactive Image File Size Calculator',
  tocItems: IFS_TOC_ITEMS,
  GuideArticle: ImageFileSizeGuideArticle,
  faqs: IFS_FAQS,
  countryRules: null,
};
