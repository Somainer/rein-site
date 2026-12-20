import { page } from './layout.mjs';

// GitHub Pages serves 404.html at whatever path was requested, so links here are absolute.
export function notFound(cfg) {
  const root = cfg.baseUrl + '/';
  const main = `
    <section class="nf">
      <div class="wrap nf-inner">
        <p class="nf-code" aria-hidden="true">404</p>
        <h1>找不到这个页面</h1>
        <p class="nf-en" lang="en">This page doesn’t exist.</p>
        <p class="cta">
          <a class="btn btn-primary" href="${root}">回到驭言首页</a>
          <a class="btn btn-ghost" href="${root}en/" hreflang="en" lang="en">Rein home</a>
        </p>
        <p class="nf-links"><a href="${root}privacy/">隐私政策</a> · <a href="${root}privacy/#en" lang="en">Privacy Policy</a> · <a href="${root}terms/">使用条款</a> · <a href="${root}terms/#en" lang="en">Terms of Use</a></p>
      </div>
    </section>`;
  return page({
    cfg, lang: 'zh', root,
    path: '/404.html',
    title: '找不到页面 · Page not found — 驭言 Rein',
    description: '找不到这个页面。This page doesn’t exist.',
    nav: `<a href="${root}privacy/">隐私</a><a class="lang" href="${root}en/" hreflang="en" lang="en">English</a>`,
    main,
    footerExtra: `<a href="${root}en/" hreflang="en" lang="en">English</a>`,
    noindex: true,
    bodyClass: 'notfound',
  });
}
