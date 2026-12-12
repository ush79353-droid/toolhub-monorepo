# SEO Standards — Omega Calculators

> Locked conventions for admin-editable, optional tool SEO. Applies to every public `/tools/[slug]` page.

## 1. Architecture

- SEO lives on the MongoDB `Tool` record (flat optional fields).
- Admin edits via Tool Editor → Express `/api/v1/admin/tools`.
- Public pages read SEO only through Next.js server → Express `/api/v1/catalog/tools/:slug`.
- Metadata is built in `frontend/src/lib/seo/tool-seo.ts` and applied by `generateMetadata()` in `tools/[slug]/page.tsx`.
- Do **not** hardcode SEO inside calculator components.

## 2. Optional Field Policy

Every editable SEO field is optional. Blank means “use fallback.” Saving a tool never requires SEO fields.

## 3. Supported Fields

Basic (Admin UI): `metaTitle`, `metaDescription`, `keywords`, `canonicalUrl`  
Open Graph: `ogTitle`, `ogDescription`, `ogImageUrl`, `ogImageAlt`, `ogType`, `ogSiteName`  
Twitter/X: `twitterCard`, `twitterTitle`, `twitterDescription`, `twitterImageUrl`, `twitterImageAlt`, `twitterSite`  
Structured data: `schemaType`, `includeFaqSchema`  

Admin SEO UI does **not** expose robots directives or sitemap fields. Public robots default to index/follow when the tool is active + allowlisted/`implemented`; otherwise `noindex`.

## 4. Fallbacks

| Field | Fallback chain |
| :--- | :--- |
| Title | Admin meta title → `Tool Name \| Omega Calculators` |
| Description | Admin meta description → short description → safe summary |
| Canonical | Valid admin http(s) URL → `SITE_URL`/`NEXT_PUBLIC_SITE_URL` + `/tools/{slug}` |
| OG title | OG title → meta title → tool name |
| OG description | OG description → meta description → short description |
| OG image | OG image → `siteConfig.defaultOgImage` |
| Twitter title/description/image | Twitter → OG → meta fallbacks |
| Robots index | Admin index **and** tool is active **and** `componentKey` is allowlisted |

## 5. Canonical Rules

- Production canonicals must never use localhost.
- Configure `NEXT_PUBLIC_SITE_URL` (or `SITE_URL`) to the real public https origin.
- Reject unsafe schemes (`javascript:`, etc.).
- Normalize trailing slashes consistently via the shared helper.

## 6. Crawl surfaces

- `frontend/src/app/robots.ts` — one `User-agent: *` group: allow `/`; disallow `/admin/`, `/api/`, `/embed/`, `/tools-audit`. No `Host` directive. Calculator JS/CSS stay on `/_next/static/` (not under `/api/` or `/embed/`). Cloudflare must not prepend a second `User-agent: *` block.
- `/sitemap.xml` is the only sitemap index. The first file is `/sitemap/static.xml`: fixed pages in `frontend/src/config/static-sitemap.ts` (their `lastModified` is stored there) plus each active category hub.
- Each active category with eligible tools is `/sitemap/{categorySlug}.xml`. That file is a urlset of every eligible tool URL in the category, including tools under a pillar or subpillar. It does not point at another sitemap. Google rejects a sitemap index that references another sitemap index.
- Do not add a tool slug to a sitemap file. A tool is included only when `isActive`, `indexable`, and `sitemapInclude` are on, a `SeoDraft` is `published`, and its component is registered.
- **Site-wide indexing kill switch:** `SITE_ALLOW_INDEXING` must be exactly `true` to allow crawling. When unset/false: `robots.txt` is `Disallow: /`, and a production sitemap is empty. `next dev` still renders the sitemap on localhost so the files can be checked. Root and tool meta stay `noindex,nofollow` until the flag is on.

## 7. Cache Policy

- Public tool fetches use `cache: 'no-store'`.
- Admin `saveToolAction` / `deleteToolAction` call `revalidatePath` for `/`, `/tools`, `/tools/{slug}`, and `/embed/{slug}`.
- After an admin SEO save, the next request to the public page must reflect the new metadata.

## 8. Structured Data

- Generated from typed fields + real page content only.
- Allowed types: `WebPage`, `WebApplication`, `BreadcrumbList`, optional `FAQPage` when matching FAQs are visible on the page.
- Site-wide `Organization` JSON-LD is emitted from the public website layout (`siteConfig`).
- Homepage / root layout also sets Open Graph + Twitter card metadata from `siteConfig`. That card is the homepage only. Every other public route sets its own `og:title`, `og:description`, `og:url`, Twitter card, and canonical through `pageSocialMetadata` (`frontend/src/lib/seo/page-social.ts`). A page that sets only `title` and `description` still inherits the homepage Open Graph object.
- JSON-LD is escaped (`<` → `\u003c`). No raw script editor.
- Do **not** emit HTML `<meta name="keywords">` from `buildToolPageMetadata` (admin `keywords` may still be stored for campaigns; it is not printed in the page head).

## 9. Testing

- Unit tests: `frontend/src/lib/seo/tool-seo.test.ts`
- Verify admin save → MongoDB → catalog API → HTML `<head>` for Loan Calculator and Auto Loan Calculator.
- Keep calculator math tests green when SEO changes.

## 10. Published guide override (ADR-027)

Finance SEO campaigns store drafts in `SeoCampaign` / `SeoDraft`. Nothing is public until an admin publishes.

- DataForSEO supplies keyword and SERP facts. OpenAI drafts copy. The server rejects a primary keyword that was not in the DataForSEO list.
- Publish writes `metaTitle`, `metaDescription`, `keywords`, matching Open Graph and Twitter title/description, and `includeFaqSchema`. It does not write `isActive`, `indexable`, `isDeveloped`, `embedEnabled`, or `componentKey`.
- A drafted `metaTitle` is the tool name, then a short benefit that names a real output from `calculatorSource`. Append ` | Omega Calculators` only when the full line is still at most 70 characters. If the suffix would exceed 70, omit it. Never cut the brand short. Name and brand alone is not enough when the suffix fits. `metaDescription` is at most 160 characters and names that output. Generic lines such as "Get started now" are rejected by the prompt.
- Every drafted article includes `## Verified method` as plain sentences, plus at least 3 FAQs about that tool's result. The formula or exact factor is `verifiedFormula` (TeX without `$` delimiters, or a plain factor such as `1 ft = 0.3048 m`). Symbol meanings are `verifiedFormulaNote`. The article must not contain TeX commands. The public page renders that formula with KaTeX under the Verified method heading. Older drafts that still have TeX inside the heading are split at render time.
- `articleMarkdown` opens with a level-2 heading (`## Short introduction` when that section exists). Every section the table of contents should list is its own `##` heading. Bold text is not a heading.
- A supplied size chart is titled `## Size chart`. A lookup table is titled `## Reference table`. When the source has neither, those headings are omitted and the article does not mention them or write N/A. Worked-example figures (EMI, totals) are `### Calculation results` under `## Worked example`. Do not combine those names. A sentence may sit between that heading and the table. A table under a heading that does not name it is rejected. Calculation results are a table only when the example has more than one result or a variation of results. One result stays a sentence or bullets, with no Calculation results heading. The draft prompt lists the blocking checks so the model writes against them. Regenerate sends the current blocking checks, any editor note from the draft page, and the previous article with the next generation. Every real cell is filled; a blank cell or a placeholder such as "months ()" is rejected. A continuation row of "..." is allowed. A section does not switch from a numbered list to bullets; a new heading comes first.
- `/tools/[slug]` renders `PublishedGuideArticle` only when a published draft exists. Otherwise the calculator file guide stays.
- `/admin/seo` remains the non-saving site preview. Campaigns live at `/admin/seo-campaigns`.

