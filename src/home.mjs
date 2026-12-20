import { esc } from './util.mjs';
import { page } from './layout.mjs';

// Homepage copy. Every product claim here matches the app's behaviour; the privacy claims are a summary of
// privacy.mjs (see README.md for where each fact comes from).
const S = {
  zh: {
    path: '/',
    title: '驭言 Rein — 说话，就是打字',
    description: '驭言是 iPhone 上的语音便签和键盘：你说，它写；说「改成四点」「删掉最后一句」「正式一点」，它就改。可以完全在手机上运行，也可以连你自己的模型服务。',
    nav: { features: '功能', engines: '听写方式', privacy: '隐私' },
    eyebrow: 'iPhone 语音便签 · 键盘',
    h1: '<span class="nw">说话，</span><span class="nw">就是打字。</span>',
    lede: '驭言把你说的话实时写成字。想改的时候直接说「改成四点」「删掉最后一句」「正式一点」，它就改好；每处改动都像修订模式一样标出来，点一下就能撤销。',
    ctaBeta: '加入 TestFlight 公测',
    ctaTour: '看看它能做什么',
    ctaPrivacy: '隐私政策',
    meta: (ios) => [`适用于 iPhone`, `需要 iOS ${ios} 或更新版本`, `不用注册`],
    heroAlt: '驭言的欢迎页：「说话，就是打字」，示例里把「三点」改成了「四点」，下面列着边说边写、说一句就改、在任何 App 里用三项功能。',
    featuresTitle: '边说边写，说改就改',
    featuresLede: '写作台和键盘用的是同一套本事：听你说，分清哪些是要写的字、哪些是说给它听的话。',
    features: [
      {
        id: 'write',
        title: '说一句，写一句',
        body: '打开就能说，字自动存进便签。停顿就是断句，标点自动补上；便签留在手机上，关掉再打开也还在。',
        shots: [{ src: 'local-dictation', alt: '驭言写作台：活动段里是刚说的两句话「明天下午三点开会。记得带上电脑。」，上方标着「本地·听写」。' }],
      },
      {
        id: 'edit',
        title: '说改就改',
        body: '直接说「改成四点」「删掉最后一句」「正式一点」。驭言分得清哪句是要写的字、哪句是对它说的话，改动处高亮标出，不满意就点「撤销」。',
        note: '语音修改需要「本地·智能」或「云端」听写方式。',
        shots: [{ src: 'edit-by-voice', alt: '说了「改成四点」之后，「三点」被划掉、换成高亮的「四点」，底部提示「把『三点』改成『四点』」，旁边是撤销按钮。' }],
      },
      {
        id: 'revisions',
        title: '每处改动都有记录',
        body: '修订记录按时间列出每一次续写和修改，带着改了哪里。任何一条都能单独撤销，不用一路退回去。',
        shots: [{ src: 'revisions', alt: '修订记录页：续写「谢谢大家」、把「三点」改成「四点」等每一条改动都有自己的撤销按钮。' }],
      },
      {
        id: 'keyboard',
        title: '驭言键盘，在任何 App 里用',
        body: '在信息、备忘录、邮件的输入框里点麦克风就能说。说的话先进键盘上的缓冲区，可以接着说、接着改，好了再插进去。打字只用一套字母键盘，拼音和英文混着打，不用切换；不开「完全访问」也能打字。',
        note: '语音输入需要打开「完全访问」，录音由驭言 App 完成。',
        shots: [
          { src: 'keyboard-voice', alt: '在信息 App 里用驭言键盘听写：缓冲区里是刚说的一句话，「三点」已改成「四点」，带撤销按钮。' },
          { src: 'keyboard-typing', alt: '用驭言键盘打字：连着打 mingtiandemeetinggaichengsidian，第一个候选是「明天的 meeting 改成四点」。' },
        ],
      },
    ],
    enginesTitle: '三种听写方式，随时切换',
    enginesLede: '第一次打开时选一种，以后在设置里随时能换。',
    engines: [
      { name: '本地·听写', tag: '不用地址和 Key', body: '用 iPhone 自带的设备端语音识别，声音在手机上转成字，不上传。识别资源由 iOS 下载和管理。' },
      { name: '本地·智能', tag: '8 GB 内存的 iPhone', body: '在本地听写之外，再加一个在手机上运行的开源模型，能听懂「改成四点」这样的话。模型约 3 GB，只有你点了「下载」才会下载，随时可以删除。' },
      { name: '云端 · 自带 API', tag: '效果最好', body: '填上你自己的实时模型服务地址和 Key，驭言从手机直接连过去，不经过开发者的服务器。还可以另配一个文本模型，专门负责润色和改写。' },
    ],
    privacyTitle: '你的话，只属于你',
    privacyLede: '驭言没有账号，也没有统计和追踪。',
    privacyPoints: [
      ['不用注册', '不需要账号，打开就能用。'],
      ['没有统计和追踪', '不接入任何第三方统计、广告或追踪工具。'],
      ['开发者没有服务器', '开发者不运营任何会经过你的语音或文字的服务器。'],
      ['本地模式不出手机', '选本地方式时，声音和文字只在 iPhone 上处理。'],
      ['云端只连你填的地址', '数据从手机直接发到你自己选的服务；Key 存在钥匙串里。'],
      ['便签留在手机上', '便签和历史只存在你的 iPhone 上，不会上传给开发者。'],
    ],
    privacyMore: '阅读完整的隐私政策',
    privacyPath: 'privacy/',
    otherHomePath: 'en/',
    otherLabel: 'English',
    otherLang: 'en',
    shotSuffix: 'zh',
  },
  en: {
    path: '/en/',
    title: 'Rein (驭言) — Talk, and it’s typed',
    description: 'Rein is a voice notes app and keyboard for iPhone. You talk, it writes. Say “make it four”, “delete the last sentence” or “more formal”, and it edits. Runs entirely on your iPhone, or on your own model service.',
    nav: { features: 'Features', engines: 'Engines', privacy: 'Privacy' },
    eyebrow: 'Voice notes & keyboard for iPhone',
    h1: '<span class="nw">Talk, and</span> <span class="nw">it’s typed.</span>',
    lede: 'Rein turns what you say into text as you talk. To change something, just say so: “make it four”, “delete the last sentence”, “more formal”. Every change is marked like a tracked change, and one tap undoes it.',
    ctaBeta: 'Join the TestFlight beta',
    ctaTour: 'See what it does',
    ctaPrivacy: 'Privacy Policy',
    meta: (ios) => ['For iPhone', `Requires iOS ${ios} or later`, 'No account'],
    heroAlt: 'Rein’s welcome screen: “Talk, and it’s typed”, with an example where “3 pm” becomes “4 pm”, and three features listed: write as you speak, edit by saying so, use it in any app.',
    featuresTitle: 'Write by talking. Edit by talking.',
    featuresLede: 'The writing desk and the keyboard share one skill: listening, and telling the words you want written from the things you say to Rein.',
    features: [
      {
        id: 'write',
        title: 'Write as you speak',
        body: 'Open it and talk; your words are saved as a note. Pauses become sentence breaks and punctuation is added for you. Notes stay on your phone and are still there next time.',
        shots: [{ src: 'local-dictation', alt: 'The Rein writing desk with two sentences just dictated in Chinese, marked “On-device · Dictation”.' }],
      },
      {
        id: 'edit',
        title: 'Edit by saying so',
        body: 'Say “make it four”, “delete the last sentence” or “more formal”. Rein tells what you want written from what you’re asking it to do, highlights every change, and puts an Undo button right there.',
        note: 'Voice editing needs the On-device · Smart or Cloud engine.',
        shots: [{ src: 'edit-by-voice', alt: 'After saying “make it four”, the old time is struck through and the new one highlighted; a bar at the bottom describes the change next to an Undo button.' }],
      },
      {
        id: 'revisions',
        title: 'Every change on record',
        body: 'The revision list shows each addition and edit in order, with what changed. Undo any single one without stepping back through the rest.',
        shots: [{ src: 'revisions', alt: 'The revision list: each change, such as appended sentences and a replaced time, has its own Undo button.' }],
      },
      {
        id: 'keyboard',
        title: 'The Rein keyboard, in any app',
        body: 'Tap the mic in Messages, Notes or Mail and talk. What you say goes into a buffer on the keyboard, where you can keep talking and editing, then insert it. For typing, one QWERTY layout takes pinyin and English together, with no switching, and works without Full Access.',
        note: 'Voice input needs Full Access; the Rein app does the recording.',
        shots: [
          { src: 'keyboard-voice', alt: 'Dictating with the Rein keyboard in Messages: the buffer holds the sentence just spoken, with one word changed by voice and an Undo button.' },
          { src: 'keyboard-typing', alt: 'Typing with the Rein keyboard: one run of letters mixing pinyin and the English word “meeting” turns into a single mixed Chinese–English candidate.' },
        ],
      },
    ],
    enginesTitle: 'Three engines. Switch any time.',
    enginesLede: 'Pick one on first launch and change it whenever you like in Settings.',
    engines: [
      { name: 'On-device · Dictation', tag: 'No address or key', body: 'Uses iPhone’s built-in on-device speech recognition. Your voice is turned into text on the phone, not uploaded. Speech assets are downloaded and managed by iOS.' },
      { name: 'On-device · Smart', tag: 'iPhones with 8 GB memory', body: 'Adds an open-source model that runs on your iPhone and understands edits like “make it four”. About 3 GB, downloaded only when you tap Download, and removable any time.' },
      { name: 'Cloud · bring your own key', tag: 'Best results', body: 'Enter your own realtime model endpoint and key, and Rein connects to it straight from your phone, with no developer server in between. Optionally add a separate text model for polishing and rewriting.' },
    ],
    privacyTitle: 'Your words stay yours',
    privacyLede: 'Rein has no accounts, no analytics and no tracking.',
    privacyPoints: [
      ['No account', 'Nothing to sign up for. Open it and talk.'],
      ['No analytics or tracking', 'No third-party analytics, ads or tracking tools.'],
      ['No developer servers', 'The developer runs no server that your voice or text passes through.'],
      ['On-device stays on device', 'With an on-device engine, audio and text are processed only on your iPhone.'],
      ['Cloud goes only where you say', 'Data goes straight from your phone to the service you chose; keys live in the Keychain.'],
      ['Notes stay on your phone', 'Notes and history are kept on your iPhone and not uploaded to the developer.'],
    ],
    privacyMore: 'Read the full privacy policy',
    privacyPath: 'privacy/#en',
    otherHomePath: '',
    otherLabel: '中文',
    otherLang: 'zh-Hans',
    shotSuffix: 'en',
  },
};

const check = '<svg class="ico" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10" fill="currentColor" opacity=".14"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function phone(root, src, alt, extra = '') {
  return `<div class="phone ${extra}"><img src="${root}assets/shots/${src}.webp" width="640" height="1391" alt="${esc(alt)}" loading="lazy" decoding="async"></div>`;
}

export function home(cfg, lang) {
  const s = S[lang];
  const root = lang === 'zh' ? './' : '../';
  const beta = cfg.testflightUrl
    ? `<a class="btn btn-primary" href="${esc(cfg.testflightUrl)}">${s.ctaBeta}</a>`
    : `<a class="btn btn-primary" href="#features">${s.ctaTour}</a>`;

  const nav = `
        <a class="nav-anchor" href="#features">${s.nav.features}</a>
        <a class="nav-anchor" href="#engines">${s.nav.engines}</a>
        <a href="${root}${s.privacyPath}">${s.nav.privacy}</a>
        <a class="lang" href="${root}${s.otherHomePath}" hreflang="${s.otherLang}" lang="${s.otherLang}">${s.otherLabel}</a>`;

  const features = s.features.map((f, i) => `
      <article class="feature${i % 2 ? ' flip' : ''}${f.shots.length > 1 ? ' duo' : ''}" id="f-${f.id}">
        <div class="feature-text">
          <h3>${f.title}</h3>
          <p>${f.body}</p>
          ${f.note ? `<p class="note">${f.note}</p>` : ''}
        </div>
        <div class="feature-shots">
          ${f.shots.map((sh, j) => phone(root, sh.src, sh.alt, f.shots.length > 1 ? (j ? 'back' : 'front') : '')).join('\n          ')}
        </div>
      </article>`).join('\n');

  const engines = s.engines.map((e) => `
        <li class="card engine">
          <h3>${e.name}</h3>
          <p class="tag">${e.tag}</p>
          <p>${e.body}</p>
        </li>`).join('');

  const points = s.privacyPoints.map(([t, d]) => `
          <li>${check}<div><h3>${t}</h3><p>${d}</p></div></li>`).join('');

  const main = `
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-text">
          <p class="eyebrow">${s.eyebrow}</p>
          <h1>${s.h1}</h1>
          <p class="lede">${s.lede}</p>
          <div class="cta">
            ${beta}
            <a class="btn btn-ghost" href="${root}${s.privacyPath}">${s.ctaPrivacy}</a>
          </div>
          <ul class="hero-meta">${s.meta(cfg.minimumIOS).map((m) => `<li>${m}</li>`).join('')}</ul>
        </div>
        <div class="hero-shot">
          <div class="phone phone-hero">
            <picture>
              <source srcset="${root}assets/shots/welcome-${s.shotSuffix}-dark.webp" media="(prefers-color-scheme: dark)">
              <img src="${root}assets/shots/welcome-${s.shotSuffix}-light.webp" width="640" height="1391" alt="${esc(s.heroAlt)}" decoding="async" fetchpriority="high">
            </picture>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="features" aria-labelledby="features-title">
      <div class="wrap">
        <header class="section-head">
          <h2 id="features-title">${s.featuresTitle}</h2>
          <p>${s.featuresLede}</p>
        </header>
${features}
      </div>
    </section>

    <section class="section section-soft" id="engines" aria-labelledby="engines-title">
      <div class="wrap">
        <header class="section-head">
          <h2 id="engines-title">${s.enginesTitle}</h2>
          <p>${s.enginesLede}</p>
        </header>
        <ul class="engine-grid" role="list">${engines}
        </ul>
      </div>
    </section>

    <section class="section" id="privacy" aria-labelledby="privacy-title">
      <div class="wrap">
        <header class="section-head">
          <h2 id="privacy-title">${s.privacyTitle}</h2>
          <p>${s.privacyLede}</p>
        </header>
        <ul class="privacy-grid" role="list">${points}
        </ul>
        <p class="more"><a class="arrow" href="${root}${s.privacyPath}">${s.privacyMore}</a></p>
      </div>
    </section>`;

  const footerExtra = `
        <a href="${root}${s.privacyPath}">${s.ctaPrivacy}</a>
        <a href="${root}${s.otherHomePath}" hreflang="${s.otherLang}" lang="${s.otherLang}">${s.otherLabel}</a>`;

  return page({
    cfg, lang, root,
    path: s.path,
    title: s.title,
    description: s.description,
    nav,
    main,
    footerExtra,
    bodyClass: 'home',
    alternates: [
      { hreflang: 'zh-Hans', path: '/' },
      { hreflang: 'en', path: '/en/' },
      { hreflang: 'x-default', path: '/' },
    ],
  });
}
