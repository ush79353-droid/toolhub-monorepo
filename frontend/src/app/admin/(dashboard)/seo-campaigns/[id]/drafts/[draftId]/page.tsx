'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { AdminPageHeader } from '@/components/admin/layout/AdminPageHeader';
import { StatusBadge } from '@/components/admin/shared/StatusBadge';
import { RichCopy, inlineNodes } from '@/components/tools/inline-text';
import { MarkdownPreview } from '@/components/tools/MarkdownPreview';
import { stripArticleFaqSection } from '@/components/tools/markdown-blocks';
import { separateVerifiedFormula } from '@/components/tools/verified-formula';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  approveSeoDraftAction,
  getSeoDraftAction,
  publishSeoDraftAction,
  regenerateSeoDraftAction,
  retrySeoDraftAction,
  saveSeoDraftAction,
  unpublishSeoDraftAction,
  type SeoContent,
  type SeoDraftDetail,
} from '@/server/seo/campaign-actions';

const ACTIVE = new Set(['queued', 'researching', 'serp', 'generating', 'validating']);

function withoutArticleFaqs(content: SeoContent | null): SeoContent | null {
  if (!content?.articleMarkdown?.trim()) return content;
  return { ...content, articleMarkdown: stripArticleFaqSection(content.articleMarkdown) };
}

export default function SeoDraftReviewPage() {
  const params = useParams<{ id: string; draftId: string }>();
  const [draft, setDraft] = React.useState<SeoDraftDetail | null>(null);
  const [form, setForm] = React.useState<SeoContent | null>(null);
  const [dirty, setDirty] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [editorNote, setEditorNote] = React.useState('');
  const dirtyRef = React.useRef(false);

  const load = React.useCallback(async () => {
    const result = await getSeoDraftAction(params.draftId);
    if (!result.success || !result.data) {
      setError(result.error || 'Draft was not found.');
      return;
    }
    setDraft(result.data);
    if (!dirtyRef.current) setForm(withoutArticleFaqs(result.data.content));
  }, [params.draftId]);

  React.useEffect(() => {
    void load();
  }, [load]);

  React.useEffect(() => {
    if (!draft || !ACTIVE.has(draft.status)) return;
    const timer = window.setInterval(() => void load(), 5000);
    return () => window.clearInterval(timer);
  }, [draft, load]);

  function edit(next: SeoContent) {
    dirtyRef.current = true;
    setDirty(true);
    setForm(next);
  }

  async function run(action: () => Promise<{ success: boolean; data?: SeoDraftDetail; error?: string }>) {
    setBusy(true);
    setError(null);
    const result = await action();
    setBusy(false);
    if (!result.success || !result.data) {
      setError(result.error || 'Request failed.');
      await load();
      return;
    }
    dirtyRef.current = false;
    setDirty(false);
    setDraft(result.data);
    setForm(withoutArticleFaqs(result.data.content));
  }

  const content = form;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={draft?.snapshot.name || 'SEO draft'}
        description={
          draft
            ? `Location ${draft.locationCode} · ${draft.languageCode}. Keyword numbers come from DataForSEO. Publishing does not change active or indexable.`
            : 'Loading draft'
        }
      >
        <Link href={`/admin/seo-campaigns/${params.id}`} className={buttonVariants({ variant: 'outline' })}>
          Back
        </Link>
      </AdminPageHeader>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      {draft ? (
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={draft.status} />
          {draft.validation?.ok ? (
            draft.validation.issues.some((issue) => issue.severity === 'flag') ? (
              <span className="text-xs text-amber-700">Warning only. Approval is allowed.</span>
            ) : (
              <span className="text-xs text-emerald-700">No blocking checks</span>
            )
          ) : (
            <span className="text-xs text-amber-700">Blocking checks open</span>
          )}
          {dirty ? <span className="text-xs text-muted-foreground">Unsaved edits</span> : null}
        </div>
      ) : null}

      {draft && draft.keywordFacts.length > 0 ? (
        <section className="space-y-2">
          <h2 className="text-sm font-semibold text-accent">Keyword research</h2>
          <p className="text-xs text-muted-foreground">
            Locked primary: {draft.primaryKeyword || '—'}
            {draft.secondaryKeywords.length > 0 ? ` · secondary: ${draft.secondaryKeywords.join(', ')}` : ''}
          </p>
          <div className="overflow-x-auto rounded-xl border border-border bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-border text-xs text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 font-medium">Keyword</th>
                  <th className="px-3 py-2 font-medium">Volume</th>
                  <th className="px-3 py-2 font-medium">Difficulty</th>
                  <th className="px-3 py-2 font-medium">CPC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {draft.keywordFacts.map((fact) => (
                  <tr key={fact.keyword}>
                    <td className="px-3 py-2">{fact.keyword}</td>
                    <td className="px-3 py-2">{fact.searchVolume ?? '—'}</td>
                    <td className="px-3 py-2">{fact.difficulty ?? '—'}</td>
                    <td className="px-3 py-2">{fact.cpc ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {draft && draft.serpItems.length > 0 ? (
        <section className="space-y-2">
          <h2 className="text-sm font-semibold text-accent">SERP titles</h2>
          <ol className="list-decimal space-y-1 pl-5 text-sm text-foreground/80">
            {draft.serpItems.map((item) => (
              <li key={`${item.position}-${item.url}`}>
                {item.title}{' '}
                <a href={item.url} className="text-primary hover:underline" target="_blank" rel="noreferrer">
                  {item.url}
                </a>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {draft && draft.validation?.issues?.length > 0 ? (
        <ul className="space-y-1 rounded-xl border border-border bg-white p-4 text-sm">
          {draft.validation.issues.map((issue, index) => (
            <li key={`${issue.code}-${index}`} className={issue.severity === 'block' ? 'text-red-700' : 'text-amber-700'}>
              {issue.severity === 'block' ? 'Block' : 'Warning'}: {issue.message}
            </li>
          ))}
        </ul>
      ) : null}

      {content ? (
        <section className="space-y-4 rounded-2xl border border-border bg-white p-5">
          <label className="block text-xs font-medium text-accent">
            Meta title
            <Input className="mt-1" value={content.metaTitle} onChange={(event) => edit({ ...content, metaTitle: event.target.value })} />
          </label>
          <label className="block text-xs font-medium text-accent">
            Meta description
            <Textarea className="mt-1" value={content.metaDescription} onChange={(event) => edit({ ...content, metaDescription: event.target.value })} />
          </label>
          <label className="block text-xs font-medium text-accent">
            Keywords
            <Input className="mt-1" value={content.keywords} onChange={(event) => edit({ ...content, keywords: event.target.value })} />
          </label>
          <label className="block text-xs font-medium text-accent">
            Primary keyword
            <Input className="mt-1" value={content.primaryKeyword} onChange={(event) => edit({ ...content, primaryKeyword: event.target.value })} />
          </label>
          <label className="block text-xs font-medium text-accent">
            H1
            <Input className="mt-1" value={content.h1 ?? ''} onChange={(event) => edit({ ...content, h1: event.target.value })} />
          </label>
          <label className="block text-xs font-medium text-accent">
            Search intent
            <Textarea className="mt-1" value={content.searchIntent ?? ''} onChange={(event) => edit({ ...content, searchIntent: event.target.value })} />
          </label>
          <label className="block text-xs font-medium text-accent">
            Keyword map
            <Textarea className="mt-1" value={content.keywordMap ?? ''} onChange={(event) => edit({ ...content, keywordMap: event.target.value })} />
          </label>
          <label className="block text-xs font-medium text-accent">
            Topical mapping
            <Textarea className="mt-1" value={content.topicalNote ?? ''} onChange={(event) => edit({ ...content, topicalNote: event.target.value })} />
          </label>
          <label className="block text-xs font-medium text-accent">
            Editorial notes
            <Textarea className="mt-1" value={content.editorialNote ?? ''} onChange={(event) => edit({ ...content, editorialNote: event.target.value })} />
          </label>
          {content.articleMarkdown?.trim() ? (
            <div className="space-y-2">
              <label className="block text-xs font-medium text-accent">
                Verified formula
                <Textarea
                  className="mt-1 min-h-16 font-mono text-xs"
                  value={content.verifiedFormula ?? ''}
                  onChange={(event) => edit({ ...content, verifiedFormula: event.target.value })}
                  placeholder="Formula or factor only. TeX is allowed here, not in the article."
                />
              </label>
              <label className="block text-xs font-medium text-accent">
                Formula note
                <Textarea
                  className="mt-1 min-h-16 text-xs"
                  value={content.verifiedFormulaNote ?? ''}
                  onChange={(event) => edit({ ...content, verifiedFormulaNote: event.target.value })}
                  placeholder="M = payment, P = principal"
                />
              </label>
              <label className="block text-xs font-medium text-accent">
                Page markdown
                <Textarea
                  className="mt-1 min-h-64 font-mono text-xs"
                  value={content.articleMarkdown}
                  onChange={(event) => edit({ ...content, articleMarkdown: event.target.value })}
                />
              </label>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                {(() => {
                  const preview = separateVerifiedFormula(
                    content.articleMarkdown,
                    content.verifiedFormula ?? '',
                    content.verifiedFormulaNote ?? ''
                  );
                  return (
                    <MarkdownPreview markdown={preview.markdown} formula={preview.formula} formulaNote={preview.note} />
                  );
                })()}
              </div>
            </div>
          ) : null}
          {!content.articleMarkdown?.trim() ? content.sections.map((section, index) => (
            <fieldset key={section.id} className="space-y-2 rounded-xl border border-border p-3">
              <legend className="px-1 text-xs font-semibold text-accent">{section.title || `Section ${index + 1}`}</legend>
              <Input
                value={section.title}
                onChange={(event) => {
                  const sections = content.sections.slice();
                  sections[index] = { ...section, title: event.target.value };
                  edit({ ...content, sections });
                }}
              />
              <Textarea
                value={section.paragraphs.join('\n\n')}
                onChange={(event) => {
                  const paragraphs = event.target.value.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);
                  const sections = content.sections.slice();
                  sections[index] = { ...section, paragraphs: paragraphs.length > 0 ? paragraphs : [''] };
                  edit({ ...content, sections });
                }}
              />
              <div className="space-y-3 rounded-lg bg-muted/40 px-3 py-2 text-sm leading-relaxed text-foreground/85">
                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <RichCopy key={paragraphIndex} text={paragraph} />
                ))}
                {section.bullets.length > 0 ? (
                  <ul className="list-disc space-y-1 pl-5">
                    {section.bullets.map((bullet, bulletIndex) => (
                      <li key={`bullet-${bulletIndex}`}>
                        {inlineNodes(bullet.replace(/^\s*[-*]\s+/, ''), `${section.id}-b-${bulletIndex}`)}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <Input
                placeholder="Formula (leave empty unless a person verified it)"
                value={section.formula}
                onChange={(event) => {
                  const sections = content.sections.slice();
                  sections[index] = { ...section, formula: event.target.value };
                  edit({ ...content, sections });
                }}
              />
            </fieldset>
          )) : null}
          {content.faqs.map((faq, index) => (
            <fieldset key={`faq-${index}`} className="space-y-2 rounded-xl border border-border p-3">
              <legend className="px-1 text-xs font-semibold text-accent">FAQ {index + 1}</legend>
              <Input
                value={faq.question}
                onChange={(event) => {
                  const faqs = content.faqs.slice();
                  faqs[index] = { ...faq, question: event.target.value };
                  edit({ ...content, faqs });
                }}
              />
              <Textarea
                value={faq.answer}
                onChange={(event) => {
                  const faqs = content.faqs.slice();
                  faqs[index] = { ...faq, answer: event.target.value };
                  edit({ ...content, faqs });
                }}
              />
            </fieldset>
          ))}
          <label className="block text-xs font-medium text-accent">
            Disclaimer
            <Textarea className="mt-1" value={content.disclaimer} onChange={(event) => edit({ ...content, disclaimer: event.target.value })} />
          </label>
          <div className="space-y-2">
            {content.links.map((link, index) => (
              <div key={`link-${index}`} className="grid gap-2 sm:grid-cols-2">
                <Input
                  value={link.anchor}
                  onChange={(event) => {
                    const links = content.links.slice();
                    links[index] = { ...link, anchor: event.target.value };
                    edit({ ...content, links });
                  }}
                />
                <Input
                  value={link.slug}
                  placeholder={link.proposed ? 'Proposed topic (no slug)' : 'slug'}
                  onChange={(event) => {
                    const links = content.links.slice();
                    links[index] = { ...link, slug: event.target.value };
                    edit({ ...content, links });
                  }}
                />
              </div>
            ))}
          </div>
        </section>
      ) : (
        <p className="text-sm text-muted-foreground">Copy appears here after research and generation finish.</p>
      )}

      <label className="block text-xs font-medium text-accent">
        Edits for the next regenerate
        <Textarea
          className="mt-1"
          value={editorNote}
          placeholder="Optional. Example: write the one loan scenario as sentences, not a one-row table."
          onChange={(event) => setEditorNote(event.target.value)}
          disabled={busy || draft?.status === 'published'}
        />
        <span className="mt-1 block font-normal text-muted-foreground">
          Regenerate sends the blocking checks on this draft, plus anything you write here.
        </span>
      </label>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={busy || !content || draft?.status === 'published'}
          onClick={() => content && void run(() => saveSeoDraftAction(params.draftId, content))}
        >
          Save edits
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={busy || draft?.status === 'published'}
          onClick={() =>
            void run(async () => {
              const result = await regenerateSeoDraftAction(params.draftId, false, editorNote);
              if (result.success) setEditorNote('');
              return result;
            })
          }
        >
          Regenerate copy
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={busy || draft?.status === 'published'}
          onClick={() =>
            void run(async () => {
              const result = await regenerateSeoDraftAction(params.draftId, true, editorNote);
              if (result.success) setEditorNote('');
              return result;
            })
          }
        >
          Research again
        </Button>
        <Button
          type="button"
          disabled={busy || dirty || draft?.status !== 'needs_review' || !draft.validation?.ok}
          onClick={() => void run(() => approveSeoDraftAction(params.draftId))}
        >
          Approve
        </Button>
        <Button
          type="button"
          disabled={busy || draft?.status !== 'approved'}
          onClick={() => void run(() => publishSeoDraftAction(params.draftId))}
        >
          Publish
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={busy || draft?.status !== 'published'}
          onClick={() => void run(() => unpublishSeoDraftAction(params.draftId))}
        >
          Unpublish
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={busy || draft?.status !== 'failed'}
          onClick={() => void run(() => retrySeoDraftAction(params.draftId))}
        >
          Retry
        </Button>
      </div>
    </div>
  );
}
