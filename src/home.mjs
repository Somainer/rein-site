import { esc } from './util.mjs';
import { page } from './layout.mjs';

// Homepage copy. Every product claim here matches the app's behaviour; the privacy claims are a summary of
// privacy.mjs (see README.md for where each fact comes from).
const S = {
  zh: {
    path: '/',
    title: '驭言 Rein — 说话，就是打字',
    description: '驭言是 iPhone 上的语音便签和键盘：你说，它写；说「改成四点」「删掉最后一句」「正式一点」，它就改。听写和修改可以全在手机上完成，也可以连你自己的模型服务。',
    nav: { features: '功能', keyboard: '键盘', engines: '听写方式', privacy: '隐私' },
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
        body: '打开就能说，字自动存进便签。停顿就是断句，标点自动补上。关掉再打开，便签还在。',
        shot: { src: 'dictation', alt: '驭言写作台：活动段里是刚说的三句话「周六想去爬山，叫上小林一起。早上八点在地铁口见。记得带水和帽子。」，上方标着「本地·听写」。' },
      },
      {
        id: 'edit',
        title: '说改就改',
        body: '直接说「改成四点」「删掉最后一句」「正式一点」。驭言分得清哪句是要写的字、哪句是对它说的话，改动处高亮标出，不满意就点「撤销」。',
        note: '语音修改需要「本地·智能」或「云端」听写方式。',
        shot: { src: 'edit', alt: '说了「改成四点」之后，「三点」的「三」被划掉，换成高亮的「四」；底部写着「把『三点』改成『四点』」，旁边是撤销按钮。' },
      },
      {
        id: 'revisions',
        title: '每处改动都有记录',
        body: '修订记录按时间列出每一次续写和修改，带着改了哪里。任何一条都能单独撤销，不用一路退回去。',
        shot: { src: 'revisions', alt: '修订记录页：续写的两句话、把「三点」改成「四点」、把「晚饭」改成「火锅」，每一条都有自己的撤销按钮。' },
      },
    ],
    keyboard: {
      title: '<span class="nw">驭言键盘，</span><span class="nw">在任何 App 里用</span>',
      lede: '想说就说，想打就打。在信息、备忘录、邮件里，都是同一个键盘。',
      lead: [
        {
          title: '点一下麦克风，在原地说',
          body: '不用离开正在用的 App。说「改成四点」「删掉最后一句」，它就改；说「发送」，字就写进输入框，如果回车键是「发送」，还会直接发出去。',
          note: '在键盘里直接听写，需要用「云端」方式、打开「完全访问」、允许过麦克风，声音从键盘直接发到你自己的服务。其他情况由驭言 App 收音：先跳过去，再回来接着说。',
        },
        {
          title: '拼音、英文，混着打',
          body: '一套字母键盘，不用切换中英文。连着打 mingtiandemeetinggaichengsidian，第一个候选就是「明天的 meeting 改成四点」。',
          note: '词库在手机上，不开「完全访问」、不联网也能打字。',
        },
      ],
      shots: [
        { src: 'keyboard-voice', alt: '在提醒事项里用驭言键盘听写：键盘上是刚说的「明天下午四点，还在二楼会议室。记得带上电脑。」，其中「三」划掉、换成了「四」，下面有撤销和插入按钮。' },
        { src: 'keyboard-typing', alt: '在提醒事项里用驭言键盘打字：连着打 mingtiandemeetinggaichengsidian，第一个候选是「明天的 meeting 改成四点」。' },
      ],
      gestures: [
        { src: 'kb-flick', title: '往下拨，打出标点', body: '问号、叹号、@ 和数字都印在字母键上，往下一拨就是，不用切页。长按还有更多。', alt: '驭言键盘：在 b 键上往下拨，键上方的气泡里是问号。' },
        { src: 'kb-trackpad', title: '长按空格，移动光标', body: '按住空格左右滑，光标跟着走。拼音打到一半，也能回到前面补一个字母。', alt: '驭言键盘：长按空格后，键上的字都隐去，整个键盘变成触控板。' },
        { src: 'kb-expanded', title: '候选能滑，也能展开', body: '候选栏左右滑着看，点右边的箭头，展开成一整页慢慢挑。', alt: '驭言键盘：候选栏展开成一整页，四列候选字词。' },
      ],
      points: [
        ['打错了也认得', '漏一个字母、按到旁边的键、前后颠倒，都能猜回来：打 engkui，第一个就是「崩溃」。'],
        ['联想下一个词', '写完一个词，候选栏接着给下一个。排序会看光标前面的文字，还有你平时的选择。'],
        ['全角半角自己分', '中文里是「，」「～」，英文里是 , 和 ~。想要另一种，长按就有。'],
        ['删除键会手势', '往左滑，一次删一个词；往上滑，一下清空。清错了，点「撤销」放回来。'],
        ['触感自己调', '关、轻、中、强四档，在驭言的设置里选。需要「完全访问」。'],
        ['最多三种识别语言', '中文、English、日本語等，自动分辨你说的是哪种。云端三种都听，本地自动听前两种。'],
      ],
      whereTitle: '哪些在手机上完成，哪些用你自己的服务',
      where: [
        { name: '打字', tag: '在手机上完成', body: '拼音、纠错和联想用键盘自带的词库，不联网。' },
        { name: '听写', tag: '看你选的方式', body: '本地方式在 iPhone 上识别。云端方式把声音直接发到你自己填的服务。' },
        { name: '整句推测', tag: '云端方式下，用你自己的服务', body: '候选里标着 ✦ 的那条。用云端方式并同意后默认开着，会把正在拼的字母和光标附近的文字发给你填的服务来猜整句。可以在设置里关掉。' },
      ],
    },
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
      ['本地方式在本地处理', '选本地方式时，识别和修改都在 iPhone 上完成，声音和文字不发给任何模型服务。'],
      ['云端只连你填的地址', '数据从手机直接发到你自己选的服务；Key 存在钥匙串里。'],
      ['便签归你自己', '便签和历史存在你的 iPhone 上。iCloud 同步默认打开，会再存一份到你自己的 iCloud，可以关掉；不会上传给开发者。'],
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
    description: 'Rein is a voice notes app and keyboard for iPhone. You talk, it writes. Say “make it four”, “delete the last sentence” or “more formal”, and it edits. Dictation and editing can run entirely on your iPhone, or on your own model service.',
    nav: { features: 'Features', keyboard: 'Keyboard', engines: 'Engines', privacy: 'Privacy' },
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
        body: 'Open it and talk; your words are saved as a note. Pauses become sentence breaks and punctuation is added for you. Your notes are still there next time.',
        shot: { src: 'dictation', alt: 'The Rein writing desk with three sentences just dictated in Chinese about a Saturday hike, marked as on-device dictation.' },
      },
      {
        id: 'edit',
        title: 'Edit by saying so',
        body: 'Say “make it four”, “delete the last sentence” or “more formal”. Rein tells what you want written from what you’re asking it to do, highlights every change, and puts an Undo button right there.',
        note: 'Voice editing needs the On-device · Smart or Cloud engine.',
        shot: { src: 'edit', alt: 'After saying “make it four”, the old time is struck through and the new one highlighted; a bar at the bottom describes the change next to an Undo button.' },
      },
      {
        id: 'revisions',
        title: 'Every change on record',
        body: 'The revision list shows each addition and edit in order, with what changed. Undo any single one without stepping back through the rest.',
        shot: { src: 'revisions', alt: 'The revision list: two dictated sentences and two replaced words, each with its own Undo button.' },
      },
    ],
    keyboard: {
      title: 'The Rein keyboard, in any app',
      lede: 'Talk when you want to talk, type when you want to type. It’s the same keyboard in Messages, Notes and Mail.',
      lead: [
        {
          title: 'Tap the mic and talk, right there',
          body: 'You stay in the app you’re using. Say “make it four” or “delete the last sentence” and it edits. Say “send” and the text goes into the field; if the return key is Send, it’s sent too.',
          note: 'Dictating right in the keyboard needs the Cloud engine, Full Access and microphone permission; audio goes straight from the keyboard to your own service. Otherwise the Rein app does the recording: it opens, then you go back and keep talking.',
        },
        {
          title: 'Pinyin and English, mixed freely',
          body: 'One QWERTY layout, no language switching. Type mingtiandemeetinggaichengsidian in one go and the first candidate is <span lang="zh-Hans">明天的 meeting 改成四点</span> (“tomorrow’s meeting is moved to four”).',
          note: 'The dictionary is on your phone. Typing works without Full Access and without a connection.',
        },
      ],
      shots: [
        { src: 'keyboard-voice', alt: 'Dictating with the Rein keyboard in Reminders: the keyboard shows the Chinese sentences just spoken, with “three” struck through and replaced by “four”, plus Undo and Insert buttons.' },
        { src: 'keyboard-typing', alt: 'Typing with the Rein keyboard in Reminders: one run of letters mixing pinyin and the word “meeting” gives a single mixed Chinese–English first candidate.' },
      ],
      gestures: [
        { src: 'kb-flick', title: 'Flick down for punctuation', body: 'Question mark, exclamation mark, @ and digits are printed on the letter keys. Flick down to type them, no page switch. Long-press for more.', alt: 'The Rein keyboard: flicking down on the b key shows a question mark in the bubble above it.' },
        { src: 'kb-trackpad', title: 'Hold space to move the cursor', body: 'Hold the space bar and slide; the cursor follows. It works inside half-typed pinyin too, so you can go back and add a letter.', alt: 'The Rein keyboard: with the space bar held, the key labels disappear and the keyboard becomes a trackpad.' },
        { src: 'kb-expanded', title: 'Scroll or expand candidates', body: 'Swipe along the candidate bar, or tap the arrow to open a full page of choices.', alt: 'The Rein keyboard: the candidate bar expanded into a full page with four columns of Chinese candidates.' },
      ],
      points: [
        ['Forgives typos', 'A missing letter, a neighboring key or two letters swapped: type engkui and the first candidate is still <span lang="zh-Hans">崩溃</span> (bengkui).'],
        ['Suggests the next word', 'After each Chinese word, the bar offers the next one. Ranking looks at the text before the cursor and at what you usually pick.'],
        ['Right punctuation width', 'Full-width <span lang="zh-Hans">，～</span> in Chinese, half-width , ~ in English. Long-press for the other one.'],
        ['Gestures on delete', 'Swipe left to delete a word at a time, or up to clear everything. Cleared by mistake? Tap Undo.'],
        ['Haptics you can set', 'Off, light, medium or strong, in Rein’s settings. Needs Full Access.'],
        ['Up to three spoken languages', 'Chinese, English, Japanese and more, told apart as you speak. Cloud listens for all three; on-device auto listens for the first two.'],
      ],
      whereTitle: 'What runs on your phone, and what uses your own service',
      where: [
        { name: 'Typing', tag: 'On your phone', body: 'Pinyin, typo correction and next-word suggestions use the keyboard’s built-in dictionary, offline.' },
        { name: 'Dictation', tag: 'Depends on your engine', body: 'On-device engines recognize speech on your iPhone. Cloud sends audio straight to the service you entered.' },
        { name: 'Whole-sentence guess', tag: 'With Cloud, uses your own service', body: 'The candidate marked ✦. On by default once you use the Cloud engine and agree: the letters you’re composing and the text near the cursor go to the service you entered to guess the whole sentence. You can turn it off in Settings.' },
      ],
    },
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
      ['On-device means on device', 'With an on-device engine, recognition and editing happen on your iPhone; audio and text go to no model service.'],
      ['Cloud goes only where you say', 'Data goes straight from your phone to the service you chose; keys live in the Keychain.'],
      ['Your notes are yours', 'Notes and history are kept on your iPhone. iCloud Sync, on by default, also keeps a copy in your own iCloud; you can turn it off. Nothing is uploaded to the developer.'],
    ],
    privacyMore: 'Read the full privacy policy',
    privacyPath: 'privacy/#en',
    otherHomePath: '',
    otherLabel: '中文',
    otherLang: 'zh-Hans',
    shotSuffix: 'en',
  },
};

// Height of the cropped keyboard shots (kb-*.webp), which are 900 px wide.
const KB_H = 836;

const check = '<svg class="ico" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10" fill="currentColor" opacity=".14"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// Every screenshot comes as <name>-light.webp and <name>-dark.webp and follows the device's appearance.
function shot(root, src, alt, { width = 780, height = 1696, eager = false } = {}) {
  return `<picture>
              <source srcset="${root}assets/shots/${src}-dark.webp" media="(prefers-color-scheme: dark)">
              <img src="${root}assets/shots/${src}-light.webp" width="${width}" height="${height}" alt="${esc(alt)}" decoding="async" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>
            </picture>`;
}

function phone(root, sh, extra = '') {
  return `<div class="phone${extra ? ` ${extra}` : ''}">
            ${shot(root, sh.src, sh.alt)}
          </div>`;
}

export function home(cfg, lang) {
  const s = S[lang];
  const root = lang === 'zh' ? './' : '../';
  const beta = cfg.testflightUrl
    ? `<a class="btn btn-primary" href="${esc(cfg.testflightUrl)}">${s.ctaBeta}</a>`
    : `<a class="btn btn-primary" href="#features">${s.ctaTour}</a>`;

  const nav = `
        <a class="nav-anchor" href="#features">${s.nav.features}</a>
        <a class="nav-anchor" href="#keyboard">${s.nav.keyboard}</a>
        <a class="nav-anchor" href="#engines">${s.nav.engines}</a>
        <a href="${root}${s.privacyPath}">${s.nav.privacy}</a>
        <a class="lang" href="${root}${s.otherHomePath}" hreflang="${s.otherLang}" lang="${s.otherLang}">${s.otherLabel}</a>`;

  const features = s.features.map((f, i) => `
      <article class="feature${i % 2 ? ' flip' : ''}" id="f-${f.id}">
        <div class="feature-text">
          <h3>${f.title}</h3>
          <p>${f.body}</p>
          ${f.note ? `<p class="note">${f.note}</p>` : ''}
        </div>
        <div class="feature-shots">
          ${phone(root, f.shot)}
        </div>
      </article>`).join('\n');

  const cards = (list) => list.map((e) => `
          <li class="card engine">
            <h3>${e.name}</h3>
            <p class="tag">${e.tag}</p>
            <p>${e.body}</p>
          </li>`).join('');

  const k = s.keyboard;
  const keyboard = `
    <section class="section section-soft" id="keyboard" aria-labelledby="keyboard-title">
      <div class="wrap">
        <header class="section-head">
          <h2 id="keyboard-title">${k.title}</h2>
          <p>${k.lede}</p>
        </header>

        <div class="kb-lead">${k.lead.map((b, i) => `
          <div class="kb-block">
            <h3>${b.title}</h3>
            <p>${b.body}</p>
            <p class="note">${b.note}</p>
          </div>
          ${phone(root, k.shots[i])}`).join('')}
        </div>

        <ul class="kb-gestures" role="list">${k.gestures.map((g) => `
          <li>
            ${shot(root, g.src, g.alt, { width: 900, height: KB_H })}
            <h3>${g.title}</h3>
            <p>${g.body}</p>
          </li>`).join('')}
        </ul>

        <ul class="kb-points" role="list">${k.points.map(([t, d]) => `
          <li><h3>${t}</h3><p>${d}</p></li>`).join('')}
        </ul>

        <h3 class="kb-where">${k.whereTitle}</h3>
        <ul class="engine-grid" role="list">${cards(k.where)}
        </ul>
      </div>
    </section>`;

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
            ${shot(root, `welcome-${s.shotSuffix}`, s.heroAlt, { eager: true })}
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

${keyboard}

    <section class="section" id="engines" aria-labelledby="engines-title">
      <div class="wrap">
        <header class="section-head">
          <h2 id="engines-title">${s.enginesTitle}</h2>
          <p>${s.enginesLede}</p>
        </header>
        <ul class="engine-grid" role="list">${cards(s.engines)}
        </ul>
      </div>
    </section>

    <section class="section section-soft" id="privacy" aria-labelledby="privacy-title">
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
