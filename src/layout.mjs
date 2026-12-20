import { esc, logo, contactLink } from './util.mjs';

const UI = {
  zh: {
    htmlLang: 'zh-Hans',
    skip: '跳到正文',
    brand: '驭言',
    brandSub: 'Rein',
    homeLabel: '驭言首页',
    navLabel: '主导航',
    privacy: '隐私',
    privacyPolicy: '隐私政策',
    otherLang: 'English',
    otherLangCode: 'en',
    contactLine: (c) => `有问题或建议？请到 ${c} 告诉我们。`,
    developer: (d) => `开发者：${d}`,
  },
  en: {
    htmlLang: 'en',
    skip: 'Skip to content',
    brand: 'Rein',
    brandSub: '驭言',
    homeLabel: 'Rein home',
    navLabel: 'Main',
    privacy: 'Privacy',
    privacyPolicy: 'Privacy Policy',
    otherLang: '中文',
    otherLangCode: 'zh-Hans',
    contactLine: (c) => `Questions or feedback? Tell us on ${c}.`,
    developer: (d) => `Developer: ${d}`,
  },
};

/**
 * Wrap page content in the shared document shell.
 *
 * links: how to reach other pages from this one. Pages at a fixed depth use relative links (so the site
 * also works on the project URL before a custom domain is set); the 404 page, served at any depth, uses absolute ones.
 */
export function page({ cfg, lang, path, root, title, description, main, nav, alternates = [], header, footerExtra = '', noindex = false, bodyClass = '' }) {
  const u = UI[lang];
  const canonical = cfg.baseUrl + path;
  const year = new Date().getUTCFullYear();
  const alt = alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${esc(cfg.baseUrl + a.path)}">`).join('\n  ');
  return `<!doctype html>
<html lang="${u.htmlLang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' data:; style-src 'self'; base-uri 'none'; form-action 'none'">
  <meta name="referrer" content="no-referrer">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  ${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(canonical)}">`}
  ${alt}
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0c0b12" media="(prefers-color-scheme: dark)">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="驭言 Rein">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${esc(cfg.baseUrl)}/assets/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="${lang === 'zh' ? 'zh_CN' : 'en_US'}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${root}assets/logo.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="${root}assets/apple-touch-icon.png">
  <link rel="stylesheet" href="${root}assets/style.css">
</head>
<body class="${bodyClass}">
  <a class="skip" href="#main">${u.skip}</a>
  <header class="site-header">
    <div class="wrap header-row">
      <a class="brand" href="${lang === 'zh' ? root : root + 'en/'}" aria-label="${u.homeLabel}">
        ${logo(32, '-h')}
        <span class="brand-name">${u.brand}<span class="brand-sub" lang="${lang === 'zh' ? 'en' : 'zh-Hans'}">${u.brandSub}</span></span>
      </a>
      ${header ?? `<nav class="site-nav" aria-label="${u.navLabel}">${nav ?? ''}</nav>`}
    </div>
  </header>
  <main id="main">
${main}
  </main>
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        ${logo(28, '-f')}
        <p>${u.contactLine(contactLink(cfg, lang))}</p>
      </div>
      <nav class="footer-links" aria-label="${u.privacyPolicy}">
        ${footerExtra}
      </nav>
      <p class="footer-meta">${esc(u.developer(cfg.developer[lang]))} · © ${year} ${esc(cfg.developer[lang])}</p>
    </div>
  </footer>
</body>
</html>
`;
}

export { UI };
