import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { calculatorCalculationPath } from './calculator-source';

const EXPORT_NAME = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

export interface WorkedExampleCall {
  exportName: string;
  argsJson: string;
  setup: string;
}

export interface WorkedExampleRun {
  markdown: string;
  error: string | null;
}

function formatFigure(value: number): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  const digits = abs >= 100 ? 2 : abs >= 1 ? 4 : 6;
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: digits }).format(value);
}

/** One level of a calculator return value, as article lines. */
export function formatExampleValue(value: unknown): string[] {
  if (typeof value === 'number') return [formatFigure(value)];
  if (typeof value === 'string') {
    const text = value.trim();
    return text ? [text] : [];
  }
  if (typeof value === 'boolean') return [value ? 'yes' : 'no'];
  if (Array.isArray(value)) {
    return value.flatMap((item) => formatExampleValue(item)).slice(0, 12);
  }
  if (!value || typeof value !== 'object') return [];
  const lines: string[] = [];
  for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
    if (item == null || typeof item === 'function') continue;
    if (typeof item === 'number') lines.push(`${key}: ${formatFigure(item)}`);
    else if (typeof item === 'string' && item.trim()) lines.push(`${key}: ${item.trim()}`);
    else if (typeof item === 'boolean') lines.push(`${key}: ${item ? 'yes' : 'no'}`);
    if (lines.length >= 12) break;
  }
  return lines;
}

export function replaceWorkedExample(markdown: string, body: string): string {
  const section = `## Worked example\n\n${body.trim()}\n`;
  const match = /^## Worked example\b/im.exec(markdown);
  if (!match || match.index == null) {
    const base = markdown.trim();
    return base ? `${base}\n\n${section}` : section;
  }
  const after = markdown.slice(match.index);
  const next = after.search(/\n## /);
  const rest = next === -1 ? '' : `\n${markdown.slice(match.index + next + 1)}`;
  return `${markdown.slice(0, match.index)}${section}${rest}`;
}

function frontendRoot(calculationFile: string): string {
  return path.resolve(calculationFile, '..', '..', '..', '..', '..');
}

function tsxCli(): string {
  let dir = __dirname;
  for (let i = 0; i < 6; i += 1) {
    const candidate = path.join(dir, 'node_modules', 'tsx', 'dist', 'cli.mjs');
    if (fs.existsSync(candidate)) return candidate;
    dir = path.dirname(dir);
  }
  throw new Error('tsx is not installed.');
}

function runExport(calculationFile: string, exportName: string, args: unknown): unknown {
  const frontend = frontendRoot(calculationFile);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'seo-example-'));
  const file = path.join(dir, 'run.ts');
  const script = `import * as mod from ${JSON.stringify(pathToFileURL(calculationFile).href)};
const fn = mod[${JSON.stringify(exportName)}];
if (typeof fn !== 'function') {
  const names = Object.keys(mod).filter((key) => typeof mod[key] === 'function');
  throw new Error('Export is not a function. Available: ' + names.slice(0, 40).join(', '));
}
const args = ${JSON.stringify(args)};
void (async () => {
  const result = Array.isArray(args) ? await fn(...args) : await fn(args);
  const text = JSON.stringify(result);
  if (text == null || text.length > 8000) throw new Error('Calculator result is empty or too large.');
  console.log(text);
})().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
`;
  fs.writeFileSync(file, script);
  try {
    const run = spawnSync(
      process.execPath,
      [tsxCli(), '--tsconfig', path.join(frontend, 'tsconfig.json'), file],
      {
        cwd: frontend,
        encoding: 'utf8',
        timeout: 25_000,
        windowsHide: true,
      },
    );
    if (run.error) throw run.error;
    if (run.status !== 0) {
      const detail = (run.stderr || run.stdout || 'Calculator call failed.').trim().slice(0, 500);
      throw new Error(detail);
    }
    return JSON.parse(run.stdout.trim());
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

/**
 * Runs one exported function from the tool's calculation.ts and replaces the
 * worked-example section with that result. The model chooses the call. It does not choose the figures.
 */
export function applyCalculatorWorkedExample(input: {
  componentKey: string;
  call: WorkedExampleCall | null;
  markdown: string;
}): WorkedExampleRun {
  const call = input.call;
  const exportName = call?.exportName.trim() ?? '';
  const setup = call?.setup.trim() ?? '';
  if (!EXPORT_NAME.test(exportName)) {
    return {
      markdown: input.markdown,
      error: 'worked example must name one calculation.ts function in workedExample.exportName.',
    };
  }
  let args: unknown;
  try {
    args = JSON.parse(call?.argsJson.trim() || 'null') as unknown;
  } catch {
    return { markdown: input.markdown, error: 'workedExample.argsJson must be JSON.' };
  }
  const calculationFile = calculatorCalculationPath(input.componentKey);
  if (!calculationFile) {
    return { markdown: input.markdown, error: 'This tool has no calculation.ts to run.' };
  }
  try {
    const result = runExport(calculationFile, exportName, args);
    const lines = formatExampleValue(result);
    if (lines.length === 0) {
      return { markdown: input.markdown, error: `${exportName} returned no figures.` };
    }
    const body = [setup, ...lines.map((line) => `- ${line}`)].filter(Boolean).join('\n\n');
    return { markdown: replaceWorkedExample(input.markdown, body), error: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Calculator call failed.';
    return { markdown: input.markdown, error: message.slice(0, 500) };
  }
}
