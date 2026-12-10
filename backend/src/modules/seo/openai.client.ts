import OpenAI from 'openai';
import { env } from '../../config/env';
import type { KeywordFact, SuggestedLink } from './choose-keyword';
import {
  clipSeoRaw,
  SECTION_BULLET_MAX,
  SECTION_PARAGRAPH_MAX,
  seoContentSchema,
  type SeoContent,
} from './content';
import type { SeoSnapshot, SerpItem } from './seo.model';
import { SEO_SYSTEM_PROMPT } from './openai.prompt';
import { applyCalculatorWorkedExample, type WorkedExampleCall } from './run-worked-example';

const DRAFT_SCHEMA: Record<string, unknown> = {
  type: 'object',
  additionalProperties: false,
  required: [
    'metaTitle',
    'metaDescription',
    'keywords',
    'primaryKeyword',
    'h1',
    'searchIntent',
    'keywordMap',
    'topicalNote',
    'editorialNote',
    'articleMarkdown',
    'sections',
    'faqs',
    'links',
    'sources',
    'disclaimer',
    'workedExample',
  ],
  properties: {
    metaTitle: { type: 'string' },
    metaDescription: { type: 'string' },
    keywords: { type: 'string' },
    primaryKeyword: { type: 'string' },
    h1: { type: 'string' },
    searchIntent: { type: 'string' },
    keywordMap: { type: 'string' },
    topicalNote: { type: 'string' },
    editorialNote: { type: 'string' },
    articleMarkdown: { type: 'string' },
    disclaimer: { type: 'string' },
    sections: {
      type: 'array',
      minItems: 0,
      maxItems: 12,
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['id', 'title', 'paragraphs', 'bullets', 'formula', 'formulaNote'],
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          paragraphs: {
            type: 'array',
            minItems: 1,
            maxItems: SECTION_PARAGRAPH_MAX,
            items: { type: 'string' },
          },
          bullets: {
            type: 'array',
            maxItems: SECTION_BULLET_MAX,
            items: { type: 'string' },
          },
          formula: { type: 'string' },
          formulaNote: { type: 'string' },
        },
      },
    },
    faqs: {
      type: 'array',
      minItems: 0,
      maxItems: 12,
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['question', 'answer'],
        properties: {
          question: { type: 'string' },
          answer: { type: 'string' },
        },
      },
    },
    links: {
      type: 'array',
      minItems: 0,
      maxItems: 8,
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['slug', 'anchor', 'proposed'],
        properties: {
          slug: { type: 'string' },
          anchor: { type: 'string' },
          proposed: { type: 'boolean' },
        },
      },
    },
    workedExample: {
      type: 'object',
      additionalProperties: false,
      required: ['exportName', 'argsJson', 'setup'],
      properties: {
        exportName: { type: 'string' },
        argsJson: { type: 'string' },
        setup: { type: 'string' },
      },
    },
    sources: {
      type: 'array',
      maxItems: 8,
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['label', 'url', 'fact'],
        properties: {
          label: { type: 'string' },
          url: { type: 'string' },
          fact: { type: 'string' },
        },
      },
    },
  },
};

export async function draftSeoContent(input: {
  snapshot: SeoSnapshot;
  componentKey: string;
  calculatorSource: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  keywordFacts: KeywordFact[];
  serpItems: SerpItem[];
  suggestedLinks: SuggestedLink[];
  revisionBrief?: string;
}): Promise<{ content: SeoContent; calls: number }> {
  if (!env.OPENAI_API_KEY || !env.OPENAI_SEO_MODEL) {
    throw new Error('OpenAI SEO model is not configured.');
  }
  const client = new OpenAI({ apiKey: env.OPENAI_API_KEY, timeout: 180_000 });
  const completion = await client.chat.completions.create({
    model: env.OPENAI_SEO_MODEL,
    max_completion_tokens: 12000,
    messages: [
      { role: 'system', content: SEO_SYSTEM_PROMPT },
      {
        role: 'user',
        content: `${JSON.stringify({
          tool: input.snapshot,
          calculatorSource: input.calculatorSource,
          primaryKeyword: input.primaryKeyword,
          secondaryKeywords: input.secondaryKeywords,
          keywordFacts: input.keywordFacts.map((fact) => ({
            keyword: fact.keyword,
            searchVolume: fact.searchVolume,
            difficulty: fact.difficulty,
            cpc: fact.cpc,
          })),
          serpTitles: input.serpItems.map((item) => ({ position: item.position, title: item.title })),
          links: input.suggestedLinks.map((link) => ({ slug: link.slug, anchor: link.anchor })),
        })}\n\nWrite for this tool only. Do not target a word count. Return sections as an empty array. Put the public page in articleMarkdown, including a Markdown table only for charts present in calculatorSource. Required headings: ## Verified method with the formula or exact factor from calculatorSource, and ## Worked example. workedExample.exportName is one function exported by calculation.ts. workedExample.argsJson is the JSON argument for that function. workedExample.setup names only the inputs. Do not write calculated payments, totals, or converted amounts. The server runs the function and writes the worked example figures. Return at least 3 faqs about this tool's result. metaTitle: tool name, then a real output, then " | Omega Calculators", at most 70 characters. "Loan Calculator | Omega Calculators" is rejected. metaDescription: at most 160 characters, naming the inputs and the specific output. "Get started now" is rejected. SECTION TITLES: never start a line with **. That line is rejected. Write ## Heading as the only text on its line, then a blank line, then the sentence. Bold is allowed only after "- " or "1. ". These system-prompt rules apply to this tool and to every calculator type. Show a Calculation results table only when it has more than one data row. One data row means delete that heading and that table, and write the result as a sentence. In one section use only numbered steps or only bullets. A section title is a ## heading on its own line, never a bold title glued to the sentence.${
          input.revisionBrief?.trim()
            ? `\n\n${input.revisionBrief.trim()}\n\nRewrite the page so every blocking check above already passes.`
            : ''
        }`,
      },
    ],
    response_format: {
      type: 'json_schema',
      json_schema: {
        name: 'seo_tool_draft',
        strict: true,
        schema: DRAFT_SCHEMA,
      },
    },
  });
  const choice = completion.choices[0];
  if (choice?.finish_reason === 'length') {
    throw new Error('OpenAI stopped before the draft finished.');
  }
  const text = choice?.message?.content;
  if (!text) throw new Error('OpenAI returned an empty draft.');
  const raw = JSON.parse(text) as { workedExample?: WorkedExampleCall };
  const clipped = clipSeoRaw(raw) as Record<string, unknown>;
  const applied = applyCalculatorWorkedExample({
    componentKey: input.componentKey,
    call: raw.workedExample ?? null,
    markdown: typeof clipped.articleMarkdown === 'string' ? clipped.articleMarkdown : '',
  });
  clipped.articleMarkdown = applied.markdown;
  if (applied.error) {
    const note = typeof clipped.editorialNote === 'string' ? clipped.editorialNote : '';
    clipped.editorialNote = `worked_example_run: ${applied.error}\n${note}`.slice(0, 2500);
  }
  return { content: seoContentSchema.parse(clipped), calls: 1 };
}
