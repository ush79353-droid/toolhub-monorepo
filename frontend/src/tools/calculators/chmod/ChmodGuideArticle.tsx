import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PERM_MAP, generateChmodResult } from './calculation';
import { CHMOD_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const warnBox =
  'mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const rwx = { read: true, write: true, execute: true };
const r_x = { read: true, write: false, execute: true };
const rw_ = { read: true, write: true, execute: false };
const r__ = { read: true, write: false, execute: false };

const ex755 = generateChmodResult(rwx, r_x, r_x, false, false, false);
const ex644 = generateChmodResult(rw_, r__, r__, false, false, false);
const ex4755 = generateChmodResult(rwx, r_x, r_x, true, false, false);

export function ChmodGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Unix and Linux filesystems control access with read, write, and
          execute bits for three classes: user (owner), group, and others.
          Those bits are shown as a symbolic string like{' '}
          <span className="font-mono">rwxr-xr-x</span>, as octal{' '}
          <span className="font-mono">755</span>, or as binary triples. The{' '}
          <span className="font-mono">chmod</span> command changes that mode.
          This calculator builds the command from Allow/Deny controls and
          converts among symbolic, octal, and binary forms—including setuid,
          setgid, and sticky.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/binary-to-text-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Binary to Text Converter
          </Link>
          {' · '}
          <Link
            href="/tools/ascii-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            ASCII Converter
          </Link>
          .
        </div>
      </section>

      <section id="chmod-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is chmod command?
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong className="font-medium text-accent">chmod</strong> means
          change mode. It sets permission bits on files and directories. Each
          class gets a digit built from read (4) + write (2) + execute (1).
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">Read</strong> — file contents or
            directory listing (subject to directory rules).
          </li>
          <li>
            <strong className="text-accent">Write</strong> — modify file data or
            directory entries.
          </li>
          <li>
            <strong className="text-accent">Execute</strong> — run a file or
            traverse a directory.
          </li>
        </ul>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[20rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Class</th>
                <th className="px-3 py-2 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border">
                <td className="px-3 py-2">User / owner</td>
                <td className="px-3 py-2">Owner of the file or directory</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">Group</td>
                <td className="px-3 py-2">
                  Users in the file&apos;s group
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2">Others</td>
                <td className="px-3 py-2">Everyone else</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[24rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Permission</th>
                <th className="px-3 py-2 font-semibold">Symbolic</th>
                <th className="px-3 py-2 font-semibold">Octal</th>
                <th className="px-3 py-2 font-semibold">Binary</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {PERM_MAP.map((row) => (
                <tr key={row.octal} className="border-b border-border last:border-0">
                  <td className="px-3 py-2">{row.label}</td>
                  <td className="px-3 py-2 font-mono">{row.symbolic}</td>
                  <td className="px-3 py-2 font-mono">{row.octal}</td>
                  <td className="px-3 py-2 font-mono">{row.binary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          chmod accepts symbolic operators (u+x) or absolute octal modes. This
          tool focuses on absolute modes and notation conversion.
        </p>
      </section>

      <section id="chmod-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Chmod example</h2>
        <div className={formulaBox}>
          <p className="font-semibold font-mono">{ex755.command}</p>
          <p>
            User 4+2+1 = 7 (<span className="font-mono">rwx</span>) · Group
            4+0+1 = 5 (<span className="font-mono">r-x</span>) · Others 5 →
            octal <span className="font-mono">{ex755.octal}</span>, symbolic{' '}
            <span className="font-mono">{ex755.symbolic}</span>, binary{' '}
            <span className="font-mono">{ex755.binary}</span>.
          </p>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[18rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Permission class</th>
                <th className="px-3 py-2 font-semibold">Symbolic</th>
                <th className="px-3 py-2 font-semibold">Octal</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border">
                <td className="px-3 py-2">User</td>
                <td className="px-3 py-2 font-mono">rwx</td>
                <td className="px-3 py-2 font-mono">7</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">Group</td>
                <td className="px-3 py-2 font-mono">r-x</td>
                <td className="px-3 py-2 font-mono">5</td>
              </tr>
              <tr>
                <td className="px-3 py-2">Others</td>
                <td className="px-3 py-2 font-mono">r-x</td>
                <td className="px-3 py-2 font-mono">5</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={`${formulaBox} mt-4`}>
          <p className="font-semibold font-mono">{ex644.command}</p>
          <p>
            Owner read/write, everyone else read-only:{' '}
            <span className="font-mono">{ex644.symbolic}</span> ={' '}
            <span className="font-mono">{ex644.octal}</span>. Typical for
            ordinary text files.
          </p>
        </div>
      </section>

      <section id="chmod-special" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Chmod permissions: special modes
        </h2>
        <p className="mt-3 text-muted-foreground">
          A leading octal digit encodes setuid (4), setgid (2), and sticky (1).
          In the symbolic string, those appear as <span className="font-mono">s</span>/
          <span className="font-mono">S</span> or{' '}
          <span className="font-mono">t</span>/
          <span className="font-mono">T</span> in the execute positions—lowercase
          when the corresponding execute bit is also set.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[22rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Permission</th>
                <th className="px-3 py-2 font-semibold">Octal</th>
                <th className="px-3 py-2 font-semibold">Meaning</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border">
                <td className="px-3 py-2">Setuid</td>
                <td className="px-3 py-2 font-mono">4000</td>
                <td className="px-3 py-2">Set effective user ID</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2">Setgid</td>
                <td className="px-3 py-2 font-mono">2000</td>
                <td className="px-3 py-2">Set effective group ID</td>
              </tr>
              <tr>
                <td className="px-3 py-2">Sticky bit</td>
                <td className="px-3 py-2 font-mono">1000</td>
                <td className="px-3 py-2">
                  Restricts deletion in shared directories
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={formulaBox}>
          <p>
            Example: 755 + setuid →{' '}
            <span className="font-mono">{ex4755.octal}</span> /{' '}
            <span className="font-mono">{ex4755.symbolic}</span>.
          </p>
        </div>
      </section>

      <section id="chmod-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this chmod calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select Find chmod command or a conversion mode.</li>
          <li>Set owner / group / other read, write, and execute.</li>
          <li>Enable special modes if needed.</li>
          <li>Or paste symbolic, octal, or binary input for conversion.</li>
          <li>Review command, symbolic, octal, binary, and the table.</li>
          <li>Copy or share the result.</li>
        </ol>
        <div className={warnBox}>
          <strong className="font-medium">Caution:</strong> chmod 777 grants
          all standard permissions to everyone. Prefer least privilege.
        </div>
      </section>

      <section id="chmod-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...CHMOD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
