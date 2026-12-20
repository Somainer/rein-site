// Small helpers shared by the page templates. No dependencies.

/** Escape a value for HTML text or a double-quoted attribute. */
export function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/** "2026-12-21" → "2026 年 12 月 21 日" / "December 21, 2026" */
export function formatDate(iso, lang) {
  const [y, m, d] = iso.split('-').map(Number);
  if (lang === 'zh') return `${y} 年 ${m} 月 ${d} 日`;
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];
  return `${months[m - 1]} ${d}, ${y}`;
}

/** The contact link, as configured in site.config.json. */
export function contactLink(cfg, lang) {
  return `<a href="${esc(cfg.contact.url)}">${esc(cfg.contact.label[lang])}</a>`;
}

/** Inline logo (same artwork as assets/logo.svg; decorative next to the visible name). */
export function logo(size = 32, idSuffix = '') {
  const g = `rein-g${idSuffix}`;
  return `<svg class="logo" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4F46E5"/><stop offset="1" stop-color="#8B5CF6"/></linearGradient></defs><rect width="100" height="100" rx="22.4" fill="url(#${g})"/><path d="M62 30 H32 A14 14 0 0 0 18 44 V56 A14 14 0 0 0 32 70 H68 A14 14 0 0 0 82 56 V46" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M75.5 47.5 L82 38.5 L88.5 47.5 Z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><rect x="29.5" y="40" width="4.6" height="20" rx="2.3" fill="#fff"/><rect x="41" y="46.5" width="4" height="7" rx="2" fill="#fff" opacity=".9"/><rect x="49" y="42.5" width="4" height="15" rx="2" fill="#fff" opacity=".9"/><rect x="57" y="45" width="4" height="10" rx="2" fill="#fff" opacity=".9"/><rect x="65" y="47.5" width="4" height="5" rx="2" fill="#fff" opacity=".9"/></svg>`;
}
