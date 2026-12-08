function resolveSiteUrl(): string {
  const fromEnv =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.SITE_URL?.trim() ||
    '';
  if (fromEnv) return fromEnv.replace(/\/+$/, '');
  return 'http://localhost:3000';
}

export const siteConfig = {
  name: 'Omega Calculators',
  description:
    'Free online calculators and unit converters for loans, BMI, math, finance, health, and everyday measurements — with formulas and worked examples on each page.',
  url: resolveSiteUrl(),
  defaultOgImage: '/images/logo/icon-with-bg.png',
  /** Default browser-tab / share title (homepage). Keep under ~60 characters. */
  defaultTitle: 'Free Online Calculators – Loan, BMI & Unit Converters',
  links: {
    github: 'https://github.com/mega-tools/platform',
  },
  /**
   * Who runs the site. Change these here.
   * Empty fields stay off the public pages.
   * `email` is the general address on About and Contact.
   */
  operator: {
    name: '',
    city: 'Karachi',
    country: 'Pakistan',
    email: 'info@omegacalculators.com',
  },
  /**
   * Contact page. Empty business email and address lines stay off the page.
   * Set `responseTime` to a window you can keep. Leave it blank to hide that line.
   * City and country for a postal address come from `operator`.
   */
  contact: {
    businessEmail: 'contact@omegacalculators.com',
    phone: '',
    responseTime: '3 to 5 business days',
    company: 'Uzair Software House',
    street: '',
  },
  /**
   * Privacy policy. Change the date and the email-keeping period here.
   */
  privacy: {
    updated: 'November 14, 2026',
    emailRetention: '12 months',
  },
  /** Terms of service. Change the date here. */
  terms: {
    updated: 'November 14, 2026',
  },
  /** Disclaimer page. Change the date here. */
  disclaimer: {
    updated: 'November 14, 2026',
  },
  /** DMCA policy. Change the date here. */
  dmca: {
    updated: 'November 22, 2026',
  },
  /** Footer social icons. Change hrefs here; empty href hides that icon. */
  social: [
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61596926560778' },
    { id: 'x', label: 'X', href: 'https://x.com/OmegaCalcuun' },
    // { id: 'instagram', label: 'Instagram', href: 'https://instagram.com/' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/omega-calculators-050a28453/' },
    { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@OmegaCalculators' },
    { id: 'github', label: 'GitHub', href: 'https://github.com/omegacalculators-sys' },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
