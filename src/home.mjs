import { esc, logo, contactLink } from './util.mjs';
import { page } from './layout.mjs';

// Homepage copy, Chinese and English. The page follows one sentence: it is said, one character of it is changed, and
// the same thing then happens on the Mac and on the iPhone. Every claim matches the apps' behaviour.
//
// The English page differs where the apps do: swapping two sentences by voice is recognised in Chinese only. The candidates under “grow” are what the released typing engine really puts first;
// the people and the project are made up. README.md says where they come from.


const S = {
  zh: {
    htmlLang: 'zh-Hans', path: '/', root: './', og: 'og.png', name: '驭言',
    title: '驭言 — 用说的写，用说的改',
    description: '驭言是 Mac 和 iPhone 上的听写和输入法。说出来的字立刻在屏幕上，说「把三点改成四点」，只有那个字变。',
    skip: '跳到正文', navLabel: '主导航', nav: ['两台设备', '隐私', '下载'], other: { href: 'en/', lang: 'en', label: 'English' },
    h1: ['用说的写，', '用说的改。'],
    intro: '驭言是 Mac 和 iPhone 上的听写和输入法，给每天要写很多消息、邮件、文档和评审意见的人。',
    mac: '下载 Mac 预览版', phone: '加入 iPhone 公测',
    getMac: (f) => `Mac 预览版 ${f.version}，需要 macOS ${f.macOS}。iPhone 公测经 TestFlight 安装。`,
    getPhone: (f) => `iPhone 公测经 TestFlight 安装，需要 iOS ${f.iOS}。Mac 预览版需要 macOS ${f.macOS}。`,
    getNoMac: (f) => `经 TestFlight 安装，需要 iOS ${f.iOS}。Mac 预览版还在准备。`,
    demoLabel: '演示',
    demoText: '先说：周会改到周四下午三点，地点还是三楼会议室。字立刻出现在屏幕上。再说：把三点改成四点。只有「三点」的「三」变成了「四」，「三楼」没有动。点「撤销」就退回去。',
    line: [['周会', '改到', '周四'], ['下午', { from: '三', to: '四', rest: '点，' }], ['地点', '还是'], [{ keep: '三楼' }, '会议室。']],
    tags: { changed: '改了', back: '退回来了', kept: '没动' },
    said: ['「周会改到周四下午三点，地点还是三楼会议室」', '「把三点改成四点」'],
    note: '把「三点」改成「四点」', noteBack: '退回「三点」了', undo: '撤销', redo: '再改一次', replay: '重放',
    why: '三点改了，<br>三楼没动。',
    whyText: ['说错了，不用删掉重说，也不用把整段交给模型重写。哪句是要写的字、哪句是说给它听的，驭言自己分。', '改过的字会标出来几秒，旁边就是「撤销」。'],
    orders: [
      ['「把三点改成四点」', '只换那一个字，别处不动。'],
      ['「把第一句和第二句换一下」', '两句对调，字不改。'],
      ['「正式一点」', '这一段换个口气。不满意就撤销，回到原来那段。'],
      ['「撤销」', '退回上一次改动。'],
      ['「小林，门带一下」', '像是跟旁边的人说的，先放在一边，不写进去。'],
    ],
    pair: '<span class="nw">Mac 和 iPhone，</span><span class="nw">说法一样。</span>',
    macTitle: 'Mac：在光标下面说',
    macText: ['光标在哪个 App 的输入框里，就在哪里说。字先出现在光标下的小条里，停一下，才写进输入框。', '写进去以后还能改。接着说「把三点改成四点」，输入框里换掉的也只有那个字，你自己打的不碰。'],
    keys: '「按住说话」和「免按说话」是两个键，都能换成自己顺手的：单个修饰键、fn、功能键或组合键。默认是右 ⌥，也可以不设。',
    key: '右 ⌥', keyRows: [['按住说话', '按着时听，松开就停'], ['免按说话', '按一下开始，再按一下结束']],
    field: '各位好，',
    macAlt: 'Mac 上光标下面的小条：「周会改到周四下午四点，地点还是三楼会议室。」，「四」标着浅蓝底色，下面写着把「三点」改成「四点」，旁边是撤销。',
    phoneTitle: 'iPhone：在键盘上说',
    phoneText: ['在信息、邮件、备忘录里切到驭言键盘，点一下麦克风就说。未落定的半句先以灰字显在键盘顶栏，说完直接进输入框，润色和语音改字都就地完成。', '也可以直接说「发送」：字写进输入框；回车键是「发送」的地方，会一起发出去。', '在键盘上直接收音，要用云端听写，并打开「完全访问」。别的情况会先跳到驭言 App 收音，再回来接着说。'],
    phoneAlt: 'iPhone 上的驭言键盘：「明天下午四点在三楼会议室开周会，记得带上第四季度的预算表和客户名单。」，「四」标着浅蓝底色，下面写着把「三点」改成「四点」，右边是撤销。',
    notes: '<span class="nw">还没想好发给谁，</span><span class="nw">先说成便签。</span>',
    notesText: '打开驭言就能说，字边说边出来，自动存下。Mac 和 iPhone 上都有便签。',
    notesAlt: 'iPhone 上的驭言便签：三段已经写好的会议安排，最后一行灰字「下周一之前把报价发给采购」正在写。',
    type: '<span class="nw">不方便出声，</span><span class="nw">就打字。</span>',
    typeText: ['中文英文连着打，不用切换；iPhone 和 iPad 上打开日语键盘，日语罗马音也能一起连着打。漏了字母、前后打反了，也能猜回来。词库在本机，断网照样打。', '人名和项目名加进词汇表，打字能直接打出来，听写也更容易写对。'],
    mixedAlt: 'Mac 上的驭言输入法：拼音和 meeting 连着打，第一个候选是「我们明天的 meeting 时间」。',
    typoAlt: 'Mac 上的驭言输入法：把 jintian 打成 jintain，第一个候选还是「今天」。',
    kbAlt: 'iPhone 上的驭言键盘：连着打一整串字母，第一个候选就是整句。',
    grow: '<span class="nw">词库不在大，</span><span class="nw">在新。</span>',
    growText: '再厚的词典，也没有你同事的名字和你们项目的叫法。驭言的词库跟着你长。',
    learn: [
      { keys: 'mingtianwenhuli', pre: '明天问', was: '护理', now: '胡莉', when: '第一次，你改过来' },
      { keys: 'hulishuokeyi', now: '胡莉', post: '说可以', when: '下一次，第一个就是' },
    ],
    learnTitle: '改过一次，就记住',
    learnText: ['写进去又改对的词，马上记住；没写进去、另选出来的，再选一次也记住。下次打到它，排在前面。', '学这一步在设备上完成，不用模型，不联网。学错了可以删，不想要可以整个关掉。'],
    toolsLabel: ['你打的', '加词前', '加词后'],
    tools: [
      ['shenyanqiu', '神眼球', '沈砚秋'],
      ['yinghuozhangben', '英国账本', '萤火账本'],
      ['yanhuiwangguan', '宴会网管', '雁回网关'],
      ['shuangxiepiaoyi', '双鞋飘逸', '双写漂移'],
    ],
    toolsTitle: '没打过的，让 AI 工具先加好',
    toolsText: ['Claude Code、Codex 这类工具读得到你的项目。用 MCP 接到驭言，它把人名、项目名、术语先加进词汇表，第一次打就出得来；iPhone、iPad 和 Mac 上听写也会用到。', '它看得到词和读音，看不到便签、听写和打字记录，也改不了你自己加的词。加错了，一批一起撤销。', '默认关着。在 设置 › 词汇表 里打开，复制一段命令，到电脑的终端里运行一次就接上了。iPhone 要和电脑在同一个 Wi-Fi，驭言开在屏幕上，第一次在手机上点「同意」。'],
    toolsNote: '我们编了一个项目来试，38 个名字和术语：加词前 2 个排在第一，Claude Code 加完，35 个排在第一。',
    phoneColumn: 'iPhone 和 iPad',
    table: '两台设备，<span class="nw">各能做什么</span>',
    rows: (f) => [
      ['用说的改', '写进输入框以后也能改', '写进输入框以后也能就地改'],
      ['听写用什么', '你自己的模型服务', '你自己的模型服务，或者设备本机'],
      ['便签', '存在这台 Mac 上', '存在设备上，经你自己的 iCloud 同步，可以关'],
      ['词汇表', '存在这台 Mac 上，还没接 iCloud。和 iPhone 之间靠「复制全部」「粘贴导入」', '经你自己的 iCloud，同步到你的 iPhone 和 iPad'],
      ['让 AI 工具加词', '用 MCP 接 Claude Code、Codex 这类工具', '一样，要和电脑在同一个 Wi-Fi'],
      ['现在是', `预览版，需要 macOS ${f.macOS}。有些 App 还没试过`, `iPhone 和 iPad 公测版，需要 iOS ${f.iOS}`],
    ],
    service: [
      ['云端听写，要接你自己的模型服务', '填上服务地址、Key 和实时模型的名字，驭言从你的设备直接连过去，不经过我们的服务器。服务要支持 GPT-Live 协议。费用由服务商收。只打字，什么都不用填。'],
      ['iPhone 也可以不接', '选本机听写，声音不离开手机。想在本机也能用说的改，需要 8 GB 内存的 iPhone，再下载约 1.6 GB 的模型。'],
    ],
    more: '还有这些',
    moreList: [
      ['说完自动理顺', '接了文本模型，停下来时会改正听错的字。改了哪里会标出来，也可以整个关掉。'],
      ['最多认三种语言', '中文、English、日本語等，自己分辨说的是哪种。'],
      ['联网猜整句', '用的也是你自己的服务，会先问过你，随时能关。'],
      ['标点不用切页', 'iPhone 键盘上，字母键往下一拨，就是标点和数字。'],
      ['写代码的地方只打英文', 'Mac 上，终端的命令行和代码编辑器默认不出中文，按 ⇧ 切换。'],
      ['密码框里不听也不写', 'Mac 上，光标在密码框里时，驭言不工作。'],
      ['没有账号，没有统计', '不用注册，不接任何统计、广告和追踪。'],
    ],
    end: '说一句试试。',
    footLabel: '页脚', contact: (c) => `有问题或建议？请到 ${c} 告诉我们。`, legal: ['隐私政策', '使用条款'], dev: '开发者：',
  },
  en: {
    htmlLang: 'en', path: '/en/', root: '../', og: 'og-en.png', name: 'Rein',
    title: 'Rein — Write by talking. Edit by talking.',
    description: 'Rein is dictation and a Chinese–English input method for Mac and iPhone. Your words are on screen as you speak. Say “change 3 pm to 4 pm” and only that number changes.',
    skip: 'Skip to content', navLabel: 'Main', nav: ['Mac and iPhone', 'Privacy', 'Download'], other: { href: '', lang: 'zh-Hans', label: '中文' },
    h1: ['Write by talking.', 'Edit by talking.'],
    intro: 'Rein is dictation and a Chinese–English input method for Mac and iPhone, for people who spend the day writing messages, emails, docs and reviews.',
    mac: 'Download Mac preview', phone: 'Join the iPhone beta',
    getMac: (f) => `Mac preview ${f.version}, needs macOS ${f.macOS}. The iPhone beta installs through TestFlight.`,
    getPhone: (f) => `Installs through TestFlight, needs iOS ${f.iOS}. The Mac preview needs macOS ${f.macOS}.`,
    getNoMac: (f) => `Installs through TestFlight, needs iOS ${f.iOS}. The Mac preview is on its way.`,
    demoLabel: 'Demo',
    demoText: 'First you say: the weekly sync moves to 3 pm, still on floor 3. The words appear right away. Then you say: change 3 pm to 4 pm. Only the 3 in “3 pm” becomes a 4; “floor 3” is untouched. Undo puts it back.',
    line: [['The ', 'weekly ', 'sync '], ['moves to ', { from: '3', to: '4', rest: ' pm, ' }], ['still ', 'on '], ['floor ', { keep: '3', rest: '.' }]],
    tags: { changed: 'changed', back: 'put back', kept: 'untouched' },
    said: ['“The weekly sync moves to 3 pm, still on floor 3”', '“Change 3 pm to 4 pm”'],
    note: 'Changed “3 pm” to “4 pm”', noteBack: 'Back to “3 pm”', undo: 'Undo', redo: 'Change it again', replay: 'Replay',
    why: '3 pm changed.<br>Floor 3 didn’t.',
    whyText: ['Said it wrong? You don’t have to delete it and start over, or hand the whole paragraph to a model. Rein tells the words you want written from the words meant for it.', 'What changed stays highlighted for a few seconds, with Undo right next to it.'],
    orders: [
      ['“Change 3 pm to 4 pm”', 'Only that number changes. Nothing else moves.'],
      ['“Delete the last sentence”', 'It’s gone. The rest stays as it was.'],
      ['“More formal”', 'The paragraph changes its tone. If you don’t like it, undo brings the old one back.'],
      ['“Undo”', 'Takes back the last change.'],
      ['“Lin, could you get the door?”', 'Sounds like it was meant for someone in the room, so it’s set aside, not written.'],
    ],
    pair: 'Say it the same way <span class="nw">on Mac and iPhone.</span>',
    macTitle: 'Mac: right under the cursor',
    macText: ['Put the cursor in a text field, in any app, and talk. Your words show up in a small strip under the cursor, then go into the field when you pause.', 'You can still edit them there. Say “change 3 pm to 4 pm” and only that number changes in the field. What you typed yourself is left alone.'],
    keys: '“Hold to talk” and “Hands-free” are two keys. Set each to what suits you: a single modifier, fn, a function key or a combination. Both start as right ⌥, and either can be left unset.',
    key: 'Right ⌥', keyRows: [['Hold to talk', 'Listens while you hold it'], ['Hands-free', 'Press to start, press again to stop']],
    field: '各位好，',
    macAlt: 'The strip under the cursor on a Mac, with a Chinese sentence: the weekly meeting moves to 4 pm on Thursday, still in the third-floor meeting room. Only the character for “four” is highlighted, with a line saying what changed and an Undo button.',
    phoneTitle: 'iPhone: right on the keyboard',
    phoneText: ['Switch to the Rein keyboard in Messages, Mail or Notes, tap the mic and talk. Unfinished words show in gray on the top bar; finished sentences go straight into the field and edit in place.', 'Or just say “send”: the text goes into the field, and where the return key is Send, it’s sent too.', 'Recording right in the keyboard needs cloud dictation and Full Access. Otherwise the Rein app opens to record, and you come back and keep talking.'],
    phoneAlt: 'The Rein keyboard on an iPhone, with a Chinese sentence about a meeting. “Three” has become “four” and is the only thing highlighted; below it, a line says what changed, with an Undo button.',
    notes: 'Not sure who it’s for yet? <span class="nw">Say it as a note.</span>',
    notesText: 'Open Rein and talk. The words appear as you speak and save themselves. There are notes on both Mac and iPhone.',
    notesAlt: 'A Rein note on an iPhone: three finished paragraphs in Chinese about a meeting, and a gray line still being spoken.',
    type: 'Can’t talk right now? <span class="nw">Type.</span>',
    typeText: ['Type pinyin and English in one run, no switching. On iPhone and iPad, turn on the Japanese keyboard and romaji joins the same run. A missing letter or two swapped ones still get you the right word. The dictionary is on your device, so it works offline.', 'Add names and project names to your vocabulary. They come up as you type, and dictation is more likely to get them right.'],
    mixedAlt: 'The Rein input method on a Mac: pinyin and the word “meeting” typed in one run give one mixed Chinese–English first candidate.',
    typoAlt: 'The Rein input method on a Mac: with two letters swapped, jintain, the first candidate is still 今天 (today).',
    kbAlt: 'The Rein keyboard on an iPhone: one run of letters, with the whole sentence as the first candidate.',
    grow: 'Your dictionary <span class="nw">keeps up with you.</span>',
    growText: 'No dictionary, however big, has your colleagues’ names or what your team calls things. Rein’s grows with you.',
    learn: [
      { keys: 'mingtianwenhuli', pre: '明天问', was: '护理', now: '胡莉', when: 'Rein wrote “ask nursing tomorrow”. You meant Hu Li, so you fixed it.' },
      { keys: 'hulishuokeyi', now: '胡莉', post: '说可以', when: 'Next time, “Hu Li says yes” comes first.' },
    ],
    learnTitle: 'Fix a word once and it sticks',
    learnText: ['Fix a word after it’s been written and Rein remembers it at once. Pick it from the list instead, and Rein remembers it the second time. After that it comes up near the top.', 'Learning happens on your device, with no model and no network. Delete what it got wrong, or turn it off.'],
    toolsLabel: ['You type', 'Before', 'After'],
    tools: [
      ['shenyanqiu', '神眼球', '沈砚秋', 'divine eyeball', 'a colleague'],
      ['yinghuozhangben', '英国账本', '萤火账本', 'British ledger', 'Firefly ledger'],
      ['yanhuiwangguan', '宴会网管', '雁回网关', 'banquet IT guy', 'Yanhui gateway'],
      ['shuangxiepiaoyi', '双鞋飘逸', '双写漂移', 'two breezy shoes', 'dual-write drift'],
    ],
    toolsTitle: 'AI tools add the words you haven’t typed yet',
    toolsText: ['Claude Code, Codex and similar tools can read your project. Connect one to Rein over MCP, and it adds names, project names and terms to your vocabulary, so they come up the first time you type them. Dictation on iPhone, iPad and Mac uses them too.', 'It sees the words and their readings. It can’t see your notes, dictation or typing history, and it can’t change words you added yourself. If a batch is wrong, undo the whole batch.', 'It’s off until you turn it on in <span lang="zh-Hans">设置 › 词汇表</span> (Settings › Vocabulary). Copy the command, run it once in your computer’s terminal, and you’re connected. For the iPhone, both need to be on the same Wi-Fi with Rein open on the phone, and you approve each tool there the first time.'],
    toolsNote: 'We tried it on a made-up project with 38 names and terms. Before, 2 of them came up first. After Claude Code added its words, 35 did.',
    phoneColumn: 'iPhone and iPad',
    table: 'What each one does',
    rows: (f) => [
      ['Edit by talking', 'Even after the words are in the field', 'Also after the text is in the field'],
      ['Dictation runs on', 'Your own model service', 'Your own model service, or the device itself'],
      ['Notes', 'Kept on this Mac', 'Kept on the device and synced through your own iCloud, which you can turn off'],
      ['Vocabulary', 'Kept on this Mac, no iCloud yet. Copy it to and from your iPhone as text', 'Synced to your iPhone and iPad through your own iCloud'],
      ['Words from AI tools', 'Over MCP, from Claude Code, Codex and similar tools', 'The same, on the same Wi-Fi as your computer'],
      ['Right now', `A preview, needs macOS ${f.macOS}. Some apps are still untested`, `A public beta for iPhone and iPad, needs iOS ${f.iOS}`],
    ],
    service: [
      ['Cloud dictation uses your own model service', 'Enter its address, your key and the name of a realtime model. Rein connects straight from your device, with no server of ours in between. The service has to speak the GPT-Live protocol. Your provider bills you. Just typing? Nothing to set up.'],
      ['On iPhone you can skip that', 'Choose on-device dictation and your voice never leaves the phone. To edit by talking on-device too, you need an iPhone with 8 GB of memory and a model download of about 1.6 GB.'],
    ],
    more: 'Also',
    moreList: [
      ['Tidies up when you stop', 'With a text model connected, misheard words are fixed when you pause. Changes are marked, and you can turn it off.'],
      ['Up to three languages', 'Chinese, English, Japanese and more, told apart as you speak.'],
      ['Guesses whole sentences', 'Through your own service, only after asking you, and you can turn it off.'],
      ['Punctuation without paging', 'On the iPhone keyboard, flick a letter key down for punctuation and digits.'],
      ['English where you code', 'On the Mac, command lines and code editors start in English. Press ⇧ to switch.'],
      ['Off in password fields', 'On the Mac, Rein neither listens nor writes there.'],
      ['No account, no analytics', 'Nothing to sign up for. No statistics, ads or tracking.'],
    ],
    end: 'Say something.',
    footLabel: 'Footer', contact: (c) => `Questions or ideas? Tell us on ${c}.`, legal: ['Privacy Policy', 'Terms of Use'], dev: 'Developer: ',
  },
};

/** A screenshot that follows the light / dark setting. */
function pic(root, name, alt, w, h, cls = '') {
  return `<picture${cls ? ` class="${cls}"` : ''}><source srcset="${root}assets/home/${name}-dark.webp" media="(prefers-color-scheme: dark)"><img src="${root}assets/home/${name}-light.webp" width="${w}" height="${h}" alt="${esc(alt)}" decoding="async" loading="lazy"></picture>`;
}

/** The demo sentence. Twelve children in both languages: home.css times the words by position. */
function sentence(s) {
  const word = (w) => {
    if (typeof w === 'string') return `<span class="w">${w}</span>`;
    if (w.keep) return `<span class="w keep">${w.keep}<small class="tag"><b>${s.tags.kept}</b></small>${w.rest ?? ''}</span>`;
    return `<span class="w hit"><span class="swap"><i class="old">${w.from}</i><i class="new">${w.to}</i></span>${w.rest}<small class="tag"><b class="t-new">${s.tags.changed}</b><b class="t-old">${s.tags.back}</b></small></span>`;
  };
  return s.line.map((part) => part.map(word).join('')).join('<br>');
}

export function home(cfg, lang) {
  const s = S[lang], root = s.root;
  const f = { version: esc(cfg.mac.version), macOS: esc(cfg.mac.minimumMacOS), iOS: esc(cfg.minimumIOS) };
  const macUrl = cfg.mac.downloadUrl.replaceAll('{version}', cfg.mac.version);
  const mac = (c) => `<a class="btn ${c}" href="${esc(macUrl)}">${s.mac}</a>`;
  const phone = (c) => `<a class="btn ${c}" href="${esc(cfg.testflightUrl)}">${s.phone}</a>`;
  // Which download comes first is decided in CSS (no scripts here): a touch device or a narrow window gets TestFlight
  // first, everything else the Mac download. The other variant is display: none, so out of the tab order too.
  // Without a Mac download link there is no Mac button at all.
  const get = macUrl
    ? `<div class="on-mac">${mac('main')}${phone('side')}<p>${s.getMac(f)}</p></div><div class="on-phone">${phone('main')}${mac('side')}<p>${s.getPhone(f)}</p></div>`
    : `<div>${phone('main')}<p>${s.getNoMac(f)}</p></div>`;
  const key = (title, detail) => `<div><dt>${title}<small>${detail}</small></dt><dd><kbd>${s.key}</kbd><svg viewBox="0 0 10 10" width="9" height="9" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></dd></div>`;
  const privacy = `${root}privacy/${lang === 'en' ? '#en' : ''}`, terms = `${root}terms/${lang === 'en' ? '#en' : ''}`;
  const otherHome = root + s.other.href;

  const body = `<body>
<a class="skip" href="#main">${s.skip}</a>
<header class="top wrap">
  <a class="brand" href="${lang === 'zh' ? root : `${root}en/`}">${logo(30, '-h')}<span>${s.name}</span></a>
  <nav aria-label="${s.navLabel}"><a class="opt" href="#devices">${s.nav[0]}</a><a class="opt" href="${privacy}">${s.nav[1]}</a><a href="${otherHome}" hreflang="${s.other.lang}" lang="${s.other.lang}">${s.other.label}</a><a class="go" href="#get">${s.nav[2]}</a></nav>
</header>
<main id="main">
<section class="hero wrap">
  <h1>${s.h1.map((l) => `<span>${l}</span>`).join(' ')}</h1>
  <div class="intro">
    <p>${s.intro}</p>
    <div class="get">${get}</div>
  </div>
</section>

<section class="demo wrap" aria-label="${s.demoLabel}">
  <p class="sr">${s.demoText}</p>
  <input class="sr" type="checkbox" id="undo"><input class="sr" type="checkbox" id="again">
  <p class="line" aria-hidden="true">${sentence(s)}</p>
  <div class="heard">
    <p class="you" aria-hidden="true"><span class="mic"><svg viewBox="0 0 24 24" width="22" height="22"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span><span class="says"><span class="s1">${s.said[0]}</span><span class="s2">${s.said[1]}</span></span></p>
    <p class="note"><span aria-hidden="true"><span class="n-new">${s.note}</span><span class="n-old">${s.noteBack}</span></span><label for="undo"><span class="n-new">${s.undo}</span><span class="n-old">${s.redo}</span></label></p>
    <label class="replay" for="again">${s.replay}</label>
  </div>
</section>

<section class="why wrap">
  <h2>${s.why}</h2>
  <div>${s.whyText.map((p) => `<p class="lead">${p}</p>`).join('')}</div>
  <dl class="orders">
    ${s.orders.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join('\n    ')}
  </dl>
</section>

<section class="pair wrap">
  <h2>${s.pair}</h2>
  <div class="two">
    <article class="dev dev-mac">
      <div class="shot shot-mac"><div class="field"><p aria-hidden="true" lang="zh-Hans">${s.field}<br><span class="caret"></span></p>${pic(root, 'strip-changed', s.macAlt, 320, 82)}</div></div>
      <h3>${s.macTitle}</h3>
      ${s.macText.map((p) => `<p>${p}</p>`).join('\n      ')}
      <div class="keys">
        <p>${s.keys}</p>
        <dl class="keyfig">${s.keyRows.map(([n, d]) => key(n, d)).join('')}</dl>
      </div>
    </article>
    <article class="dev dev-phone">
      <div class="shot shot-phone"><div class="phone cut">${pic(root, 'kb-changed', s.phoneAlt, 900, 912)}</div></div>
      <h3>${s.phoneTitle}</h3>
      ${s.phoneText.map((p) => `<p>${p}</p>`).join('\n      ')}
    </article>
  </div>
</section>

<section class="notes wrap">
  <div><h2>${s.notes}</h2><p class="lead">${s.notesText}</p></div>
  <div class="shot shot-phone"><div class="phone top-half">${pic(root, 'notes-live', s.notesAlt, 900, 1957)}</div></div>
</section>

<section class="type wrap">
  <h2>${s.type}</h2>
  <div class="cols">${s.typeText.map((p) => `<p class="lead">${p}</p>`).join('')}</div>
  <div class="two">
    <div class="shot shot-cand">${pic(root, 'cand-mixed', s.mixedAlt, 638, 166)}${pic(root, 'cand-typo', s.typoAlt, 548, 102)}</div>
    <div class="shot shot-phone"><div class="phone cut">${pic(root, 'kb-typing', s.kbAlt, 900, 792)}</div></div>
  </div>
</section>

<section class="grow wrap">
  <h2>${s.grow}</h2>
  <p class="lead">${s.growText}</p>
  <div class="two">
    <article class="dev">
      <div class="shot fig-learn">
        ${s.learn.map((l) => `<div><p class="typed" translate="no">${l.keys}</p><p class="wrote" lang="zh-Hans">${l.pre ?? ''}${l.was ? `<s>${l.was}</s>` : ''}<mark>${l.now}</mark>${l.post ?? ''}</p><p class="when">${l.when}</p></div>`).join('\n        ')}
      </div>
      <h3>${s.learnTitle}</h3>
      ${s.learnText.map((p) => `<p>${p}</p>`).join('\n      ')}
    </article>
    <article class="dev">
      <div class="shot fig-tools">
        <table role="table">
          <thead role="rowgroup"><tr role="row">${s.toolsLabel.map((t) => `<th role="columnheader" scope="col">${t}</th>`).join('')}</tr></thead>
          <tbody role="rowgroup">
            ${s.tools.map(([k, was, now, g1, g2]) => `<tr role="row"><td role="cell" class="typed" translate="no">${k}</td><td role="cell"><span lang="zh-Hans">${was}</span>${g1 ? `<small>${g1}</small>` : ''}</td><td role="cell"><mark lang="zh-Hans">${now}</mark>${g2 ? `<small>${g2}</small>` : ''}</td></tr>`).join('\n            ')}
          </tbody>
        </table>
        <p class="when">${s.toolsNote}</p>
      </div>
      <h3>${s.toolsTitle}</h3>
      ${s.toolsText.map((p) => `<p>${p}</p>`).join('\n      ')}
    </article>
  </div>
</section>

<section class="devices wrap" id="devices">
  <h2>${s.table}</h2>
  <table role="table">
    <thead role="rowgroup"><tr role="row"><td role="cell"></td><th role="columnheader" scope="col">Mac</th><th role="columnheader" scope="col">${s.phoneColumn}</th></tr></thead>
    <tbody role="rowgroup">
      ${s.rows(f).map(([a, m, p]) => `<tr role="row"><th role="rowheader" scope="row">${a}</th><td role="cell">${m}</td><td role="cell">${p}</td></tr>`).join('\n      ')}
    </tbody>
  </table>
  <dl class="service">${s.service.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
</section>

<section class="more wrap">
  <h2>${s.more}</h2>
  <ul>${s.moreList.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul>
</section>

<section class="end wrap" id="get">
  <h2>${s.end}</h2>
  <div class="get">${get}</div>
</section>
</main>
<footer class="foot wrap">
  <p>${s.contact(contactLink(cfg, lang))}</p>
  <nav aria-label="${s.footLabel}"><a href="${privacy}">${s.legal[0]}</a><a href="${terms}">${s.legal[1]}</a><a href="${otherHome}" hreflang="${s.other.lang}" lang="${s.other.lang}">${s.other.label}</a></nav>
  <p class="own">${s.dev}${esc(cfg.developer[lang])} · © ${new Date().getUTCFullYear()} ${esc(cfg.developer[lang])}</p>
</footer>
</body>`
    // a number stays with its unit
    .replace(/(iOS) (?=\d)|(右|right) (?=⌥)|(\d) (?=(?:GB|pm)\b)/g, (m) => m.trimEnd() + '\u00a0');

  return page({
    cfg, lang, path: s.path, root, title: s.title, description: s.description, body,
    css: 'home.css', ogImage: s.og, dark: '#0e0e11',
    alternates: [{ hreflang: 'zh-Hans', path: '/' }, { hreflang: 'en', path: '/en/' }, { hreflang: 'x-default', path: '/' }],
  });
}
