'use client';

import type { ReactNode } from 'react';
import { PERM_MAP } from './calculation';
import {
  CHMOD_MODE_OPTIONS,
  GUIDANCE_NOTE,
  type AllowDeny,
  type ChmodFieldErrors,
  type ChmodInput,
  type ChmodMode,
  type ChmodResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 font-mono text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: ChmodInput;
  errors: ChmodFieldErrors;
  result: ChmodResult | null;
  onChange: (next: ChmodInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Accordion({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-muted/15">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-[13px] font-semibold text-accent sm:px-4"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span>{title}</span>
        <span
          className={`inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white text-xs transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden
        >
          ▾
        </span>
      </button>
      {open ? (
        <div className="space-y-3.5 border-t border-border px-3.5 pb-3.5 pt-3 sm:px-4">
          {children}
        </div>
      ) : null}
    </div>
  );
}

function AllowSelect({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: AllowDeny;
  onChange: (v: boolean) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className={selectClass}
        value={value ? 'allow' : 'deny'}
        onChange={(e) => onChange(e.target.value === 'allow')}
      >
        <option value="allow">Allow (✓)</option>
        <option value="deny">Deny (✕)</option>
      </select>
    </div>
  );
}

function ClassRow({
  title,
  bits,
  onChange,
  idPrefix,
}: {
  title: string;
  bits: { user: boolean; group: boolean; other: boolean };
  onChange: (next: { user: boolean; group: boolean; other: boolean }) => void;
  idPrefix: string;
}) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-medium text-muted-foreground">{title}</p>
      <div className="grid gap-3 sm:grid-cols-3">
        <AllowSelect
          id={`${idPrefix}-u`}
          label="User / owner"
          value={bits.user}
          onChange={(user) => onChange({ ...bits, user })}
        />
        <AllowSelect
          id={`${idPrefix}-g`}
          label="Group"
          value={bits.group}
          onChange={(group) => onChange({ ...bits, group })}
        />
        <AllowSelect
          id={`${idPrefix}-o`}
          label="Other"
          value={bits.other}
          onChange={(other) => onChange({ ...bits, other })}
        />
      </div>
    </div>
  );
}

function mark(v: boolean): string {
  return v ? '✓' : '✕';
}

export function ChmodForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<ChmodInput>) =>
    onChange({ ...input, ...partial });
  const patchSections = (
    partial: Partial<ChmodInput['sections']>
  ) =>
    onChange({
      ...input,
      sections: { ...input.sections, ...partial },
    });

  const convertPlaceholder =
    input.mode === 'octal-to-symbolic'
      ? 'e.g. 755 or 4755'
      : input.mode === 'binary-to-symbolic'
        ? 'e.g. 111 101 101'
        : 'e.g. rwxr-xr-x';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="chmod-mode">
          Permission mode
        </label>
        <select
          id="chmod-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) =>
            patch({
              mode: e.target.value as ChmodMode,
              convertInput: '',
            })
          }
        >
          {CHMOD_MODE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {input.mode === 'find' ? (
        <>
          <Accordion
            title="Who can read?"
            open={input.sections.readOpen}
            onToggle={() =>
              patchSections({ readOpen: !input.sections.readOpen })
            }
          >
            <ClassRow
              title="Read permission (r / 4)"
              idPrefix="chmod-r"
              bits={{
                user: input.user.read,
                group: input.group.read,
                other: input.other.read,
              }}
              onChange={(bits) =>
                onChange({
                  ...input,
                  user: { ...input.user, read: bits.user },
                  group: { ...input.group, read: bits.group },
                  other: { ...input.other, read: bits.other },
                })
              }
            />
          </Accordion>

          <Accordion
            title="Who can write?"
            open={input.sections.writeOpen}
            onToggle={() =>
              patchSections({ writeOpen: !input.sections.writeOpen })
            }
          >
            <ClassRow
              title="Write permission (w / 2)"
              idPrefix="chmod-w"
              bits={{
                user: input.user.write,
                group: input.group.write,
                other: input.other.write,
              }}
              onChange={(bits) =>
                onChange({
                  ...input,
                  user: { ...input.user, write: bits.user },
                  group: { ...input.group, write: bits.group },
                  other: { ...input.other, write: bits.other },
                })
              }
            />
          </Accordion>

          <Accordion
            title="Who can execute?"
            open={input.sections.executeOpen}
            onToggle={() =>
              patchSections({
                executeOpen: !input.sections.executeOpen,
              })
            }
          >
            <ClassRow
              title="Execute permission (x / 1)"
              idPrefix="chmod-x"
              bits={{
                user: input.user.execute,
                group: input.group.execute,
                other: input.other.execute,
              }}
              onChange={(bits) =>
                onChange({
                  ...input,
                  user: { ...input.user, execute: bits.user },
                  group: { ...input.group, execute: bits.group },
                  other: { ...input.other, execute: bits.other },
                })
              }
            />
          </Accordion>

          <Accordion
            title="Special modes"
            open={input.sections.specialOpen}
            onToggle={() =>
              patchSections({
                specialOpen: !input.sections.specialOpen,
              })
            }
          >
            <div className="space-y-3">
              <div className={sectionClass}>
                <AllowSelect
                  id="chmod-setuid"
                  label="Setuid bit (4000)"
                  value={input.setuid}
                  onChange={(setuid) => patch({ setuid })}
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  Run executables with the file owner&apos;s effective user ID.
                </p>
              </div>
              <div className={sectionClass}>
                <AllowSelect
                  id="chmod-setgid"
                  label="Setgid bit (2000)"
                  value={input.setgid}
                  onChange={(setgid) => patch({ setgid })}
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  Run with the file group&apos;s EGID; on directories, affects
                  group inheritance.
                </p>
              </div>
              <div className={sectionClass}>
                <AllowSelect
                  id="chmod-sticky"
                  label="Sticky bit (1000)"
                  value={input.sticky}
                  onChange={(sticky) => patch({ sticky })}
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  On directories, restricts deletion/rename to authorized
                  owners (classic /tmp behavior).
                </p>
              </div>
            </div>
          </Accordion>
        </>
      ) : (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="chmod-convert">
            {input.mode === 'octal-to-symbolic'
              ? 'Octal permission'
              : input.mode === 'binary-to-symbolic'
                ? 'Binary permission'
                : 'Symbolic permission'}
          </label>
          <input
            id="chmod-convert"
            className={`${inputClass} font-mono`}
            value={input.convertInput}
            onChange={(e) => patch({ convertInput: e.target.value })}
            placeholder={convertPlaceholder}
            spellCheck={false}
            autoComplete="off"
          />
          <FieldError message={errors.convertInput} />
        </div>
      )}

      <Accordion
        title="CHMOD results & interpretation"
        open={input.sections.resultsOpen}
        onToggle={() =>
          patchSections({ resultsOpen: !input.sections.resultsOpen })
        }
      >
        <div className={outClass}>
          <label className={labelClass} htmlFor="chmod-cmd">
            Chmod command
          </label>
          <input
            id="chmod-cmd"
            className={resultInputClass}
            value={result?.command ?? ''}
            readOnly
            disabled
          />
        </div>
        <div className={outClass}>
          <label className={labelClass} htmlFor="chmod-sym">
            Symbolic
          </label>
          <input
            id="chmod-sym"
            className={resultInputClass}
            value={result?.symbolic ?? ''}
            readOnly
            disabled
          />
          {result ? (
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              user {result.symbolic.slice(0, 3)} · group{' '}
              {result.symbolic.slice(3, 6)} · other{' '}
              {result.symbolic.slice(6, 9)}
            </p>
          ) : null}
        </div>
        <div className={outClass}>
          <label className={labelClass} htmlFor="chmod-oct">
            Octal
          </label>
          <input
            id="chmod-oct"
            className={resultInputClass}
            value={result?.octal ?? ''}
            readOnly
            disabled
          />
        </div>
        <div className={outClass}>
          <label className={labelClass} htmlFor="chmod-bin">
            Binary
          </label>
          <input
            id="chmod-bin"
            className={resultInputClass}
            value={result?.binary ?? ''}
            readOnly
            disabled
          />
          {result?.binarySpecial ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Special bits (setuid/setgid/sticky): {result.binarySpecial}
            </p>
          ) : null}
        </div>

        {result ? (
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[16rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="px-3 py-2 font-semibold">Permission</th>
                  <th className="px-3 py-2 font-semibold">User</th>
                  <th className="px-3 py-2 font-semibold">Group</th>
                  <th className="px-3 py-2 font-semibold">Other</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="px-3 py-2">Can read</td>
                  <td className="px-3 py-2">
                    {mark(result.interpretation.read.user)}
                  </td>
                  <td className="px-3 py-2">
                    {mark(result.interpretation.read.group)}
                  </td>
                  <td className="px-3 py-2">
                    {mark(result.interpretation.read.other)}
                  </td>
                </tr>
                <tr className="border-b border-border">
                  <td className="px-3 py-2">Can write</td>
                  <td className="px-3 py-2">
                    {mark(result.interpretation.write.user)}
                  </td>
                  <td className="px-3 py-2">
                    {mark(result.interpretation.write.group)}
                  </td>
                  <td className="px-3 py-2">
                    {mark(result.interpretation.write.other)}
                  </td>
                </tr>
                <tr className="border-b border-border">
                  <td className="px-3 py-2">Can execute</td>
                  <td className="px-3 py-2">
                    {mark(result.interpretation.execute.user)}
                  </td>
                  <td className="px-3 py-2">
                    {mark(result.interpretation.execute.group)}
                  </td>
                  <td className="px-3 py-2">
                    {mark(result.interpretation.execute.other)}
                  </td>
                </tr>
                <tr>
                  <td className="px-3 py-2">Special</td>
                  <td className="px-3 py-2">
                    {result.specialEnabled.setuid ? 'setuid' : '—'}
                  </td>
                  <td className="px-3 py-2">
                    {result.specialEnabled.setgid ? 'setgid' : '—'}
                  </td>
                  <td className="px-3 py-2">
                    {result.specialEnabled.sticky ? 'sticky' : '—'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : null}

        <div className="overflow-x-auto rounded-xl border border-border">
          <p className="border-b border-border bg-muted/30 px-3 py-2 text-xs font-semibold text-accent">
            Symbolic → numerical mapping
          </p>
          <table className="w-full min-w-[20rem] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border">
                <th className="px-2 py-1.5">Permission</th>
                <th className="px-2 py-1.5">Symbolic</th>
                <th className="px-2 py-1.5">Octal</th>
                <th className="px-2 py-1.5">Binary</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {PERM_MAP.map((row) => (
                <tr key={row.octal} className="border-b border-border last:border-0">
                  <td className="px-2 py-1.5">{row.label}</td>
                  <td className="px-2 py-1.5 font-mono">{row.symbolic}</td>
                  <td className="px-2 py-1.5 font-mono">{row.octal}</td>
                  <td className="px-2 py-1.5 font-mono">{row.binary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Accordion>
    </div>
  );
}
