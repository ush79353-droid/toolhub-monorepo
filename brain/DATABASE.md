# Database Schema & Models (`DATABASE.md`)

Database: **MongoDB** accessed strictly from `backend/` via **Mongoose** (`^8.10.1`, `mongoose.set('strictQuery', true)`).

Only the Mongoose models documented below exist. No other collections (`analytics`, `audit_logs`, `cms_pages`, `settings`, `integrations`) are implemented yet. SEO campaign collections are documented in the SEO campaigns section.

---

## 1. `AdminUser` (`collection: 'admin_users'`)

- **Source:** `backend/src/modules/admins/admin-user.model.ts`
- **Responsibility:** Stores administrator accounts, Argon2id password hashes, account status, login lockout state, and single-use password reset token hashes.

### Fields & Validation

| Field | Type | Constraints / Validation | Default |
| :--- | :--- | :--- | :--- |
| `name` | `String` | Required, trimmed, `maxlength: 100` | — |
| `email` | `String` | Required, unique, trimmed, lowercase, email regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` | — |
| `passwordHash` | `String` | Required, `select: false` (hidden in default queries) | — |
| `role` | `String` | Required, enum `['super_admin', 'admin']` | `'admin'` |
| `status` | `String` | Required, enum `['active', 'disabled']` | `'active'` |
| `lastLoginAt` | `Date` | Optional | — |
| `passwordChangedAt` | `Date` | Optional | — |
| `passwordResetTokenHash` | `String` | Optional, `select: false` (SHA-256 hex digest) | — |
| `passwordResetExpiresAt` | `Date` | Optional | — |
| `failedLoginAttempts` | `Number` | Counter for consecutive failed logins | `0` |
| `lockUntil` | `Date` | Optional (set to `+15 min` at 5 failures) | — |
| `createdAt`, `updatedAt` | `Date` | Managed by `{ timestamps: true }` | — |

### Indexes & Methods
- Unique index on `email` (`unique: true, index: true`).
- Index on `status` (`index: true`).
- Instance method `toSafeObject()` strips `passwordHash`, `passwordResetTokenHash`, `passwordResetExpiresAt`, `failedLoginAttempts`, and `lockUntil`.

---

## 2. `AdminSession` (`collection: 'admin_sessions'`)

- **Source:** `backend/src/modules/auth/admin-session.model.ts`
- **Responsibility:** Server-side database-backed sessions enabling immediate session revocation and automatic expiration cleanup.

### Fields & Relationships

| Field | Type | Constraints / Relationships | Default |
| :--- | :--- | :--- | :--- |
| `sessionId` | `String` | Required, unique (64-char hex from 32 random bytes) | — |
| `adminId` | `ObjectId` | Required, `ref: 'AdminUser'` | — |
| `role` | `String` | Required, enum `['super_admin', 'admin']` | — |
| `expiresAt` | `Date` | Required (MongoDB TTL expiration timestamp) | — |
| `ipAddress` | `String` | Optional | — |
| `userAgent` | `String` | Optional | — |
| `lastActiveAt` | `Date` | Updated on authenticated requests | `Date.now` |
| `createdAt`, `updatedAt` | `Date` | Managed by `{ timestamps: true }` | — |

### Indexes
- Unique index on `sessionId`.
- Index on `adminId`.
- **TTL Index:** `expiresAt` (`index: { expires: 0 }`) — MongoDB automatically purges expired session documents.

---

## 3. `Category` (collection: `categories`)

- **Source:** `backend/src/modules/categories/category.model.ts`
- **Responsibility:** Unified 3-level self-referential hierarchy representing top-level **Categories**, **Pillars**, and **Sub-pillars**.

### Fields & Relationships

| Field | Type | Constraints / Relationships | Default |
| :--- | :--- | :--- | :--- |
| `name` | `String` | Required, trimmed, `maxlength: 160` | — |
| `slug` | `String` | Required, trimmed, lowercase | — |
| `seedKey` | `String` | Optional, trimmed (used by `seed-categories.ts` / `seed-tools.ts`) | — |
| `kind` | `String` | Required, enum `['category', 'pillar', 'sub_pillar']` | — |
| `parent` | `ObjectId \| null` | `ref: 'Category'` (`null` for `category`, points to `category` for `pillar`, points to `pillar` for `sub_pillar`) | `null` |
| `sortOrder` | `Number` | Required | `0` |
| `description` | `String` | `maxlength: 2000` | `''` |
| `iconUrl` | `String` | Public URL of the category icon. Empty unless set. Local files use `/uploads/<key>`. | `''` |
| `iconMedia` | `ObjectId \| null` | `ref: 'MediaAsset'` | `null` |
| `isActive` | `Boolean` | Visibility flag | `true` |
| `declaredToolCount` | `Number` | Active tools on this node. `categories:sync-counts` sets it from `Tool.isActive === true`: a category counts `tool.category`, a pillar counts `tool.pillar`, a sub-pillar counts `tool.subPillar`. | `0` |
| `createdAt`, `updatedAt` | `Date` | Managed by `{ timestamps: true }` | — |

### Indexes
- `{ slug: 1 }` (`unique: true`)
- `{ seedKey: 1 }` (`unique: true, sparse: true`)
- `{ parent: 1, sortOrder: 1 }`

---

## 4. `MediaAsset` (collection: `mediaassets`)

- **Source:** `backend/src/modules/media/media.model.ts`
- **Responsibility:** Tracks media files (`media/<uuid>.<ext>`) for tool icons and the library. The file itself is on local disk or S3, chosen by `STORAGE_DRIVER` at upload time.

### Fields

| Field | Type | Constraints | Default |
| :--- | :--- | :--- | :--- |
| `fileName` | `String` | Required, trimmed, `maxlength: 180` | — |
| `contentType` | `String` | Required (validated MIME: png, jpeg, webp, svg+xml, gif, pdf) | — |
| `size` | `Number` | Required (verified from the stored file, max 10 MB) | — |
| `width` | `Number` | Optional | — |
| `height` | `Number` | Optional | — |
| `altText` | `String` | `maxlength: 300` | `''` |
| `key` | `String` | Required (`media/<uuid>.<ext>`, same key on disk and on S3) | — |
| `url` | `String` | Required. Local files use `/uploads/<key>`. S3 files use `AWS_BASE_URL` + key. Delete uses this to pick the driver. | — |
| `createdAt`, `updatedAt` | `Date` | Managed by `{ timestamps: true }` | — |

### Indexes
- `{ key: 1 }` (`unique: true`)
- `{ createdAt: -1 }`

---

## 5. `Tool` (collection: `tools`)

- **Source:** `backend/src/modules/tools/tool.model.ts`
- **Responsibility:** Catalog metadata, taxonomy placement, icon reference, SEO tags, and visibility flags for each tool. *(Note: Executable calculator UI/logic lives in `frontend/src/tools/`, not in this collection.)*

### Fields & Relationships

| Field | Type | Constraints / Relationships | Default |
| :--- | :--- | :--- | :--- |
| `name` | `String` | Required, trimmed, `maxlength: 160` | — |
| `nameKey` | `String` | Required (lowercased trimmed `name` for case-insensitive uniqueness) | — |
| `slug` | `String` | Required, trimmed, lowercase | — |
| `category` | `ObjectId` | Required, `ref: 'Category'` (must have `kind === 'category'`) | — |
| `pillar` | `ObjectId \| null` | `ref: 'Category'` (`kind === 'pillar'`, child of `category`) | `null` |
| `subPillar` | `ObjectId \| null` | `ref: 'Category'` (`kind === 'sub_pillar'`, child of `pillar`) | `null` |
| `iconMedia` | `ObjectId \| null` | `ref: 'MediaAsset'` (image MIME required) | `null` |
| `iconUrl` | `String` | Resolved URL from `MediaAsset.url` | `''` |
| `executionType` | `String` | Enum `['client', 'server', 'third-party']` | `'client'` |
| `componentKey` | `String` | Trimmed, `maxlength: 100` (allowlisted frontend registry key, e.g. `'AutoLoanCalculator'`) | `''` |
| `shortDescription` | `String` | `maxlength: 500` | `''` |
| `metaTitle` | `String` | Optional SEO title, `maxlength: 70` | `''` |
| `metaDescription` | `String` | Optional SEO description, `maxlength: 160` | `''` |
| `canonicalUrl` | `String` | Optional absolute https/http canonical, `maxlength: 300` | `''` |
| `ogTitle` | `String` | Optional Open Graph title, `maxlength: 70` | `''` |
| `ogDescription` | `String` | Optional Open Graph description, `maxlength: 200` | `''` |
| `keywords` | `String` | Optional meta keywords (compatibility), `maxlength: 200` | `''` |
| `indexable` | `Boolean` | Admin indexing preference (public robots still gated by active + implemented `componentKey`) | `true` |
| `robotsFollow` | `Boolean` | Follow preference when set | `true` |
| `robotsNoarchive` / `robotsNosnippet` / `robotsNoimageindex` | `Boolean` | Optional advanced robots directives | `false` |
| `robotsMaxSnippet` | `Number \| null` | Optional `max-snippet` (`-1`…`100000`) | `null` |
| `robotsMaxImagePreview` | `String` | `''` \| `none` \| `standard` \| `large` | `''` |
| `robotsMaxVideoPreview` | `Number \| null` | Optional `max-video-preview` (`-1`…`100000`) | `null` |
| `ogImageUrl` / `ogImageAlt` | `String` | Optional OG image URL (`maxlength: 500`) + alt (`120`) | `''` |
| `ogType` / `ogSiteName` | `String` | Optional OG type (`website`/`article`) + site name | `''` |
| `twitterCard` | `String` | `''` \| `summary` \| `summary_large_image` | `''` |
| `twitterTitle` / `twitterDescription` | `String` | Optional Twitter title/description | `''` |
| `twitterImageUrl` / `twitterImageAlt` | `String` | Optional Twitter image URL/alt | `''` |
| `twitterSite` | `String` | Optional `@handle`, `maxlength: 32` | `''` |
| `schemaTypes` | `String[]` | Optional subset of `WebPage` / `WebApplication` / `BreadcrumbList` / `FAQPage` | `[]` |
| `sitemapInclude` | `Boolean` | Admin sitemap preference (eligibility still gated) | `true` |
| `sitemapPriority` | `Number \| null` | Optional `0`–`1` | `null` |
| `sitemapChangeFrequency` | `String` | Optional changefreq enum or `''` | `''` |
| `embedEnabled` | `Boolean` | Allow embedding; missing treated as enabled; only explicit `false` disables | `true` |
| `embedDefaultHeight` | `Number` | Suggested iframe height px (`320`–`4000`) | `650` |
| `embedPreferredLayout` | `String` | `responsive` \| `compact` | `responsive` |
| `embedAllowedDomains` | `String` | Advisory comma-separated host list (`maxlength: 1000`) | `''` |
| `isActive` | `Boolean` | Public catalog visibility. A registered calculator is set true only after its module and registry exist (ADR-022). An explicit false stays off. | `true` |
| `isFeatured` | `Boolean` | Homepage featured promotion flag | `false` |
| `creator` | `{ name, linkedInUrl, designation, about } \| null` | One person credited with the tool. Same shape as each reviewer. | `null` |
| `reviewers` | `Array` of the creator shape | One or two reviewers. Finance tools are filled by `tools:seed-contributors`. Health, Conversion, and Everyday Life use `tools:seed-health-contributors`, `tools:seed-conversion-contributors`, and `tools:seed-everyday-contributors`. | `[]` |
| `isDeveloped` | `Boolean` | Initial default `true` for new tools and for reseed inserts (`$setOnInsert` only). A missing value is that initial default, not proof a component exists. The tools audit writes an explicit `true` or `false` without bumping `updatedAt`. | `true` |
| `createdAt`, `updatedAt` | `Date` | Managed by `{ timestamps: true }` | — |

### Indexes
- `{ nameKey: 1 }` (`unique: true`)
- `{ slug: 1 }` (`unique: true`)
- `{ category: 1, updatedAt: -1 }`

---

## 6a. Tool feedback (Yes/No)

### `ToolFeedbackVote` (collection: `toolfeedbackvotes`)
- One document per `(tool, clientKey)` — browser anonymous key from `localStorage`.
- Fields: `tool` (ObjectId ref Tool), `slug`, `clientKey` (8..64), `vote` (`yes` | `no`), timestamps.
- Unique index: `{ tool: 1, clientKey: 1 }`.

### `ToolFeedbackStat` (collection: `toolfeedbackstats`)
- One summary row per tool with `yesCount`, `noCount`, denormalized `slug` / `name`.
- Recomputed from votes on each submit. Admin list: `/admin/tool-feedback`.

## 6. `ToolAudit` (collection: `toolaudits`)

- **Source:** `backend/src/modules/tools/tool-audit.model.ts`
- **Responsibility:** Saved development-audit reports. `kind: 'latest'` holds the current report including per-tool rows. `kind: 'run'` holds the last 20 summaries without rows.

| Field | Type | Notes |
| :--- | :--- | :--- |
| `kind` | `'latest' \| 'run'` | One latest document, plus history runs |
| `ranAt` | `Date` | When the audit was saved |
| `source` | `'filesystem' \| 'manifest'` | Live source tree, or the build-time component manifest |
| `warning` | `String` | Non-fatal scan warning |
| `total`, `developed`, `notDeveloped`, `needsReview` | `Number` | Status counts. Completion uses `developed / total` |
| `completionPercent` | `Number` | One decimal |
| `updatedCount` | `Number` | Conclusive `isDeveloped` writes requested |
| `newlyDeveloped`, `regressed` | `String[]` | Slugs whose audit status changed since the previous saved report. Empty on the first audit |
| `categoryStats` | `Object[]` | `{ category, total, developed, pending, needsReview }` |
| `duplicates` | `Object` | Duplicate ids, slugs, routes, and shared developed component keys |
| `rows` | `Mixed` | Present on `latest` only. Relative `src/` paths, no file contents |

### Indexes
- `{ kind: 1, ranAt: -1 }`

---

## Currency rates

### `CurrencyRate` (collection: `currencyrates`)

- **Source:** `backend/src/modules/currency/currency-rate.model.ts`
- **Responsibility:** Latest conversion table for one base currency. One document per `baseCurrency`.

| Field | Type | Constraints | Default |
| :--- | :--- | :--- | :--- |
| `baseCurrency` | `String` | Required, unique, trimmed, uppercase | — |
| `fullName` | `String` | Required, trimmed | — |
| `symbol` | `String` | Required, trimmed | — |
| `conversionRates` | `Map<String, Number>` | Required. Units of each code per 1 base unit. The base's own rate is 1. Convert with `amount * rate[target] / rate[source]` (ADR-021). | — |
| `fetchedAt` | `Date` | When the provider response was saved | `Date.now` |
| `isActive` | `Boolean` | | `true` |
| `createdAt`, `updatedAt` | `Date` | `{ timestamps: true }` | — |

### `CurrencyRateHistory` (collection: `currencyratehistories`)

- **Source:** `backend/src/modules/currency/currency-rate-history.model.ts`
- **Responsibility:** One snapshot per base currency each time the daily job saves rates.

| Field | Type | Constraints |
| :--- | :--- | :--- |
| `baseCurrency` | `String` | Required, trimmed, uppercase |
| `conversionRates` | `Map<String, Number>` | Required |
| `fetchedAt` | `Date` | Required |

Index: `{ baseCurrency: 1, fetchedAt: -1 }`.

Public read: `GET /api/v1/currency/rates` (see `API_CONTRACTS.md`). Tracked base list: `BASE_CURRENCIES` in `currency-metadata.ts` (54 codes after Phase 1 alignment).

---

## SEO campaigns (ADR-027)

Drafts are not fields on `Tool`. A published draft is the only SEO guide the public tool read returns.

### `SeoCampaign` (collection: `seocampaigns`)

- **Source:** `backend/src/modules/seo/seo.model.ts`
- **Responsibility:** One admin batch. Pilot campaigns cap `maxTools` at 20 and target Finance & Business.

| Field | Type | Notes |
| :--- | :--- | :--- |
| `name` | `String` | Required, max 120 |
| `categoryId` | `ObjectId` | Finance & Business category |
| `maxTools` | `Number` | 20 for the pilot |
| `status` | `String` | `running` or `ready` |
| `locationCode` | `Number` | DataForSEO location, default 2840 (United States) |
| `languageCode` | `String` | Default `en` |
| `createdBy` | `ObjectId` | Admin user |

### `SeoDraft` (collection: `seodrafts`)

- **Source:** `backend/src/modules/seo/seo.model.ts`
- **Responsibility:** One calculator inside a campaign. Unique on `campaignId + toolId`.

| Field | Type | Notes |
| :--- | :--- | :--- |
| `status` | `String` | `queued`, `researching`, `serp`, `generating`, `validating`, `needs_review`, `approved`, `published`, `rejected`, `failed` |
| `snapshot` | `Object` | Name, slug, pillar, short description, component key, category slug |
| `keywordFacts` | `Array` | Keyword, volume, difficulty, CPC from DataForSEO |
| `primaryKeyword` | `String` | Chosen from `keywordFacts` before the SERP call |
| `serpItems` | `Array` | Top organic titles and URLs only |
| `suggestedLinks` | `Array` | 3–6 sibling calculators |
| `content` | `Object` | Structured guide, FAQs, links, disclaimer, meta fields |
| `validation` | `Object` | `ok` plus block/flag issues |
| `callCounts` | `Object` | `keyword`, `serp`, `openai` provider calls (cache hits are not counted) |

Indexes: unique `{ campaignId, toolId }`, `{ toolId, status }`.

### `SeoProviderCache` (collection: `seo_provider_cache`)

- **Source:** `backend/src/modules/seo/seo.model.ts`
- **Responsibility:** Cache DataForSEO keyword and SERP payloads by location, language, and query.

Unique index on `cacheKey`.


