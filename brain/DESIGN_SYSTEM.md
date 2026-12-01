# Design System — Mega Tools / Omega Calculators

> **Rule:** The color palette below is **strictly locked** across all public website and admin dashboard views (enforced in `frontend/tailwind.config.ts`, `frontend/src/app/globals.css`, and `frontend/src/app/admin/(dashboard)/settings/page.tsx`). Do not introduce conflicting brand colors or dark-mode overrides on public canvases without an approved ADR.

---

## 1. Locked Color Palette

| Token | Hex | CSS Variable (`globals.css`) | Tailwind Key (`tailwind.config.ts`) | Role |
| :--- | :--- | :--- | :--- | :--- |
| **Primary** | `#087E8B` | `--primary: 186 89% 29%` | `brand-primary` / `primary` | Main interactive CTAs, links, active tabs, icons, focus rings |
| **Secondary** | `#D9F0EF` | `--secondary: 177 47% 90%` | `brand-secondary` / `secondary` | Highlight badges, icon containers, active pills, text selection bg |
| **Dark Accent** | `#163C43` | `--accent` / `--secondary-foreground: 189 51% 17%` | `brand-darkAccent` / `accent` | Headings (`h1`-`h3`), admin sidebar & header background, strong brand text |
| **Primary Hover** | `#066773` | `--primary-hover: 187 90% 24%` | `brand-primaryHover` / `primary-hover` | Button & primary action hover states |
| **Soft Teal** | `#EAF7F6` | `--muted: 175 46% 94%` | `brand-softTeal` / `muted` | Subtle card surfaces, table headers, banner tints |
| **Background** | `#F6F7FE` | `--background: 233 80% 98%` | `brand-background` / `background` | Public page canvas, header, and footer. Cards stay `brand-white` / `--card` so they lift off the canvas |
| **Primary Text** | `#202B2D` | `--foreground: 189 17% 15%` | `brand-text` / `foreground` | Primary body text & card foreground |
| **Secondary Text** | `#667477` | `--muted-foreground: 191 8% 43%` | `brand-textSecondary` / `muted-foreground` | Descriptions, labels, helper copy, metadata |
| **Border** | `#C3C8D4` | `--border` / `--input: 222 17% 80%` | `brand-border` / `border` / `input` | Hairline dividers, card borders, input borders |
| **Surface White** | `#FFFFFF` | `--card` / `--popover: 0 0% 100%` | `brand-white` / `card` / `white` | Cards, modals, inputs, and other raised surfaces |

### Semantic Status Accents (Admin & Feedback States)
Verified in `StatusBadge.tsx`, `PendingNotice.tsx`, forms, and alerts:
- **Success / Active:** `emerald-50` / `emerald-100` bg, `emerald-600` / `emerald-700` text, `emerald-200` border
- **Warning / Draft / Pending:** `amber-50` bg, `amber-600` / `amber-700` text, `amber-200` border
- **Error / Disabled / Destructive:** `rose-50` or `red-50` bg, `rose-600` / `red-600` text, `rose-200` border
- **Server / Third-Party Badges (`ExecutionTypeBadge.tsx`):** `sky-50`/`sky-800` (server), `purple-50`/`purple-800` (third-party)

---

## 2. Typography & Scale

- **Fonts:** Loaded in `frontend/src/app/layout.tsx` with `next/font`. **Source Sans 3** is the UI and body face (`font-sans`). **Fraunces** is the title face on `h1` and `h2` (`font-display`). **JetBrains Mono** is `font-mono` for code and figures. Small label headings, such as the footer columns, stay on Source Sans with `font-sans`.
- **Public Hero / Section Headings:** Homepage marketing H1 uses `font-display` at ~`2.15rem`→`3.35rem` on `text-accent` with a soft secondary underline accent on the closing phrase; section titles use Fraunces `text-2xl`–`text-4xl`. Directories: `text-3xl font-extrabold tracking-tight text-accent sm:text-4xl`. Shared: `text-xl font-semibold` / `text-2xl font-bold`.
- **Homepage surfaces:** Soft mint/teal hero gradient (`#d8f0ed` → white), raised white cards with `rounded-2xl`, hairline `border-border`, light elevation shadows, ~150–200ms hover transitions; `prefers-reduced-motion` disables translate lifts (see `globals.css`).
- **Interactive Calculator & Editorial Pages (master: Auto Loan Calculator — see `TOOL_DETAIL_PAGE_STANDARDS.md`):**
  - Page H1: `text-[30px] font-bold … sm:text-[34px] lg:text-[36px]` on accent; article H2 `text-[21px] font-semibold … sm:text-2xl`; in-card section H2 `text-lg … sm:text-xl`.
  - Form labels: `text-[13px] font-medium text-accent`; helper `text-xs font-normal text-muted-foreground`; controls `h-11` with centered prefix/suffix units and `autoComplete="off"`.
  - Primary Calculate CTA: compact left-aligned teal (`h-11 min-w-[8.5rem] rounded-xl bg-primary px-5 text-sm font-semibold text-white`); not full-width; sits under inputs inside the form card (ActionsBar stays below).
  - Article body: `text-[15px] font-normal leading-[1.72] sm:text-base sm:leading-[1.75]` on unified white cards with `divide-y` sections.
  - Primary result figure: teal/dark-accent highlight (`font-bold` hero metric + `font-semibold` secondary `tabular-nums` tiles).
- **Admin Headings & Labels:**
  - Page titles via `AdminPageHeader`
  - Table head cells (`DataTable.tsx`): `text-[11px] font-bold uppercase tracking-wider text-muted-foreground`
  - Form labels: `text-xs font-semibold text-accent` or `text-xs font-bold uppercase tracking-wider text-accent`
  - Slugs, URLs, timestamps, IDs, MIME types: `font-mono text-[10px]` or `text-xs`
  - Counts / table numerals: `tabular-nums`

---

## 3. Layout, Spacing & Radius Conventions

- **Base Radius:** `--radius: 0.5rem` (`rounded-lg`, `rounded-md`, `rounded-sm`). Cards typically use `rounded-xl` or `rounded-2xl`; pills use `rounded-full`; auth split container uses `rounded-[28px]`.
- **Public Container (`Container.tsx`):** `mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8` (note `tailwind.config.ts` also sets `container.screens['2xl'] = '1400px'`).
- **Ad placeholders (`AdSlot`):** Dashed `border-border`, `rounded-xl`, canvas `#F6F7FE`, centered muted “Advertisement” label; reserved min-heights for leaderboard (~90–100px) and rectangle (~250px). Never sticky; never inside calculator panels. See `AD_STANDARDS.md`.
- **Public Header:** Sticky `h-16` / `sm:h-[4.25rem]` (`top-0 z-40`), white translucent backdrop (`bg-white/95 backdrop-blur-md`) with a hairline bottom border/shadow. Share is outlined; Explore Tools is primary teal. During a page change, a 2px primary bar sits above it (`z-[70]`). Website shell uses `overflow-x-clip` to contain decorative hero/card accents.
- **Calculator aside + sticky right rail:** `StickyCalculatorAside` is a plain flow `<aside>` landmark (no sticky/internal overflow). Desktop right `ToolDetailSidebar` uses `lg:sticky lg:top-[84px]` with viewport-capped max-height. Never used on `/embed/*`.
- **Admin Shell (`AdminDashboardShell.tsx`):**
  - Desktop sidebar (`AdminSidebar`): Sticky full-height `bg-brand-darkAccent text-white`, collapsible between `w-64` (256px) and `w-[72px]`. Uses `.admin-scroll` custom thin scrollbar (`globals.css`).
  - Admin top header (`AdminHeader`): Sticky `h-16` `bg-brand-darkAccent text-white`, border `border-white/10`.
  - Main admin canvas: `p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto`.
- **Auth Split Screen (`AuthSplit.tsx`):** Centered two-column card (`max-w-5xl`, `bg-[#eef1f0]` backdrop, soft radial teal panel on left, subtle grid-masked form panel on right, gradient submit button `from-primary-hover to-[#149eab]`).

---

## 4. Reusable UI Patterns

- **Primitives (`src/components/ui/`):** `Button` (variants: `default`, `secondary`, `outline`, `ghost`, `link`; sizes: `default`, `sm`, `lg`, `icon`), `Badge`, `Card`, `Input`, `Select`, `Textarea`, `Switch`, `Tabs`.
- **Admin CRUD Patterns:**
  - `AdminPageHeader` + primary CTA button (`bg-primary text-white`)
  - `TableFilters` (debounced 300ms search, category/status selects, reset button)
  - `DataTable` (`overflow-x-auto`, `hover:bg-muted/40`) + `TablePagination` (compact page window with `…` gap indicators) + `RowActions`
  - `FormSection` cards for grouped form inputs
  - `ConfirmDialog` (`role="dialog"`, `aria-modal="true"`, `Escape` closes) for destructive/logout confirmations
  - `PendingNotice` banner to honestly indicate UI-preview / non-persisted admin modules
- **Responsive Breakpoints:** Mobile-first Tailwind (`sm:`, `md:`, `lg:`, `xl:`), with `AdminMobileSidebar` drawer on `< md` (`md:hidden`) and `MobileNavigation` on public `< md`.

