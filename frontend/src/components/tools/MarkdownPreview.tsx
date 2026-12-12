import * as React from 'react';
import { FormulaBlock } from '@/components/tools/FormulaBlock';
import { inlineNodes } from '@/components/tools/inline-text';
import { parseMarkdownBlocks, type MdBlock } from '@/components/tools/markdown-blocks';

function safeHref(url: string): string | null {
  if (url.startsWith('/') && !url.startsWith('//')) return url;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') return parsed.href;
  } catch {
    return null;
  }
  return null;
}

function richInline(text: string, keyPrefix: string): React.ReactNode[] {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\))/g);
  return parts.map((part, index) => {
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (!link) {
      return <React.Fragment key={`${keyPrefix}-${index}`}>{inlineNodes(part, `${keyPrefix}-${index}`)}</React.Fragment>;
    }
    const href = safeHref(link[2] ?? '');
    const label = link[1] ?? '';
    if (!href) return <React.Fragment key={`${keyPrefix}-${index}`}>{label}</React.Fragment>;
    const external = href.startsWith('http');
    return (
      <a
        key={`${keyPrefix}-${index}`}
        href={href}
        className="text-primary hover:underline"
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {label}
      </a>
    );
  });
}

function Block({ block, index }: { block: MdBlock; index: number }) {
  if (block.type === 'heading' && block.level === 2) {
    return (
      <h2 id={block.id} className="scroll-mt-24 text-[21px] font-semibold leading-snug tracking-tight text-accent sm:text-2xl">
        {block.text}
      </h2>
    );
  }
  if (block.type === 'heading') {
    return (
      <h3 id={block.id} className="scroll-mt-24 text-lg font-semibold text-accent">
        {block.text}
      </h3>
    );
  }
  if (block.type === 'list') {
    const ListTag = block.ordered ? 'ol' : 'ul';
    return (
      <ListTag
        className={`space-y-2 pl-5 text-[15px] leading-[1.7] text-foreground/85 sm:text-base ${
          block.ordered ? 'list-decimal' : 'list-disc'
        }`}
      >
        {block.items.map((item, itemIndex) => (
          <li key={`${index}-${itemIndex}`}>{richInline(item, `${index}-${itemIndex}`)}</li>
        ))}
      </ListTag>
    );
  }
  if (block.type === 'table') {
    return (
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[280px] border-collapse text-left text-sm">
          <thead className="border-b border-border bg-muted/40">
            <tr>
              {block.headers.map((header, headerIndex) => (
                <th key={`${index}-h-${headerIndex}`} className="px-3 py-2 font-medium text-accent">
                  {richInline(header, `${index}-h-${headerIndex}`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {block.rows.map((row, rowIndex) => (
              <tr key={`${index}-r-${rowIndex}`}>
                {block.headers.map((_, cellIndex) => (
                  <td key={`${index}-${rowIndex}-${cellIndex}`} className="px-3 py-2 text-foreground/85">
                    {richInline(row[cellIndex] ?? '', `${index}-${rowIndex}-${cellIndex}`)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return <p className="text-[15px] leading-[1.75] text-foreground/85 sm:text-base">{richInline(block.text, String(index))}</p>;
}

function isVerifiedMethod(block: MdBlock): boolean {
  return block.type === 'heading' && block.level === 2 && block.text.trim().toLowerCase() === 'verified method';
}

export function MarkdownPreview({
  markdown,
  className = '',
  formula = '',
  formulaNote = '',
}: {
  markdown: string;
  className?: string;
  formula?: string;
  formulaNote?: string;
}) {
  const blocks = parseMarkdownBlocks(markdown);
  let formulaAfter = -1;
  for (let index = 0; index < blocks.length; index += 1) {
    if (!isVerifiedMethod(blocks[index]!)) continue;
    formulaAfter = index;
    for (let next = index + 1; next < blocks.length; next += 1) {
      const block = blocks[next]!;
      if (block.type === 'heading' && block.level === 2) break;
      formulaAfter = next;
    }
    break;
  }
  return (
    <div className={`space-y-4 ${className}`}>
      {blocks.map((block, index) => (
        <React.Fragment key={`${block.type}-${index}`}>
          <Block block={block} index={index} />
          {index === formulaAfter && formula.trim() ? <FormulaBlock formula={formula} note={formulaNote} /> : null}
        </React.Fragment>
      ))}
      {formulaAfter < 0 && formula.trim() ? <FormulaBlock formula={formula} note={formulaNote} /> : null}
    </div>
  );
}
