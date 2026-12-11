import Script from 'next/script';

/** Public GTM container; override with NEXT_PUBLIC_GTM_ID when needed. */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? 'GTM-NVXLXR67';

/**
 * Loads Google Tag Manager with the site’s dataLayer + gtag bootstrap.
 * Tags (e.g. GA4) are configured inside the GTM container, not in this file.
 */
export function GoogleTagManager() {
  if (!GTM_ID) return null;

  return (
    <>
      <Script id="gtm-datalayer" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}
      </Script>
      <Script
        id="gtm-js"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}

/** Standard GTM noscript fallback — place immediately after `<body>` opens. */
export function GoogleTagManagerNoscript() {
  if (!GTM_ID) return null;

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height={0}
        width={0}
        style={{ display: 'none', visibility: 'hidden' }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
