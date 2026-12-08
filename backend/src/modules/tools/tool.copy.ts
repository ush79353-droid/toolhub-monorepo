export interface ToolCopyInput {
  name: string;
  slug: string;
  category: string;
  pillar: string | null;
  subPillar: string | null;
}

export interface ToolCopy {
  shortDescription: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  keywords: string;
}

function fit(value: string, max: number): string {
  const clean = value.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return `${(space > 24 ? cut.slice(0, space) : cut).trimEnd()}…`;
}

function placement(input: ToolCopyInput): string {
  if (input.subPillar && input.pillar) return `${input.subPillar}, part of ${input.pillar}`;
  if (input.pillar && input.pillar.toLowerCase() !== input.name.toLowerCase()) return input.pillar;
  return input.category;
}

export function buildToolCopy(input: ToolCopyInput, origin: string): ToolCopy {
  const where = placement(input);
  // Tool-specific name first; avoid repeating “grouped with {category}” on every page.
  const shortDescription = fit(
    `Use ${input.name} free online on Omega Calculators. ${where} calculator with formula and worked example.`,
    500
  );
  const metaDescription = fit(
    `${input.name} — free online calculator. Enter your numbers, see the formula, and check a worked example.`,
    160
  );
  const ogDescription = fit(
    `${input.name} on Omega Calculators: free browser calculator with formula and worked example. No account required.`,
    200
  );

  const base = origin.replace(/\/$/, '');
  return {
    shortDescription,
    metaTitle: fit(`${input.name} | Omega Calculators`, 70),
    metaDescription,
    canonicalUrl: `${base}/tools/${input.slug}`,
    ogTitle: fit(input.name, 70),
    ogDescription,
    // Leave meta keywords empty — do not emit stuffed keyword lists.
    keywords: '',
  };
}

const isDirect = process.argv[1]?.replace(/\\/g, '/').endsWith('tool.copy.ts');
if (isDirect) {
  const copy = buildToolCopy(
    {
      name: 'Economic Injury Disaster Loan Emergency Advance Calculator',
      slug: 'economic-injury-disaster-loan-emergency-advance-calculator',
      category: 'Finance & Business',
      pillar: 'Loan Calculator',
      subPillar: null,
    },
    'http://localhost:3000'
  );
  const limits: Record<string, number> = {
    shortDescription: 500,
    metaTitle: 70,
    metaDescription: 160,
    canonicalUrl: 300,
    ogTitle: 70,
    ogDescription: 200,
    keywords: 200,
  };
  for (const [field, max] of Object.entries(limits)) {
    const value = copy[field as keyof ToolCopy];
    // keywords intentionally empty (no meta keywords emission).
    if (field === 'keywords') {
      if (value.length > max) throw new Error(`${field} length ${value.length}`);
      continue;
    }
    if (!value || value.length > max) throw new Error(`${field} length ${value.length}`);
  }
  if (!copy.canonicalUrl.startsWith('http://localhost:3000/tools/')) throw new Error('canonical');
  const direct = buildToolCopy(
    { name: 'Tax Calculator', slug: 'tax-calculator', category: 'Finance & Business', pillar: null, subPillar: null },
    'http://localhost:3000'
  );
  if (!direct.shortDescription.includes('Tax Calculator')) throw new Error('tool name in shortDescription');
  if (direct.shortDescription.includes('grouped with')) throw new Error('boilerplate placement');
  if (direct.keywords) throw new Error('keywords should be empty');
  console.log('tool.copy ok');
}
