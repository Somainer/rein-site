# rein-site

Homepage, privacy policy and terms of use for **驭言 Rein**, dictation and an input method for Mac and iPhone.

- Homepage: <https://rein.somainer.com/> (中文) · <https://rein.somainer.com/en/> (English)
- Privacy policy: <https://rein.somainer.com/privacy/> (中文 and English on one page; English at `#en`)
- Terms of use: <https://rein.somainer.com/terms/> (same layout; English at `#en`)

Plain HTML and CSS. No JavaScript, no web fonts, no analytics, nothing loaded from another origin.

## Change the contact, developer name or beta link

Everything that is not decided yet lives in [`site.config.json`](site.config.json):

| Key | What it does |
|---|---|
| `developer.zh` / `developer.en` | Developer name in the footer, the privacy policy and the terms |
| `mac.version`, `mac.minimumMacOS` | Version and requirement next to the Mac download. The version number is written nowhere else |
| `mac.downloadUrl` | Mac installer, `https://…`; `{version}` is filled in from `mac.version`. **Empty: the site has no Mac download button.** A `releases/latest/download/…` link only finds releases that are not marked as pre-release |
| `contact.url`, `contact.label` | Contact link everywhere on the site, including the privacy policy and terms (`https://…` or `mailto:…`) |
| `contact.publicChannel` | `true` adds a “this channel is public, don’t post personal data” note to the privacy policy; set `false` for an email address |
| `testflightUrl` | Empty: no beta button. Set it to the `https://testflight.apple.com/join/…` link and the homepage shows “加入 TestFlight 公测 / Join the TestFlight beta” |
| `privacyEffectiveDate` | Effective date at the top of the privacy policy (`YYYY-MM-DD`) |
| `termsEffectiveDate` | Effective date at the top of the terms of use (`YYYY-MM-DD`) |
| `baseUrl` | Canonical address used in canonical links, `og:url`, the sitemap and the 404 page |
| `minimumIOS` | iOS version shown on the homepage |

Edit, commit, push to `main`. The Pages workflow rebuilds and deploys in about a minute.

## Build locally

Needs Node 18 or newer, nothing else.

```sh
node build.mjs            # writes _site/ and checks it
node build.mjs --serve    # same, then serves it on http://127.0.0.1:8080 (PORT=… to change)
```

The build fails if any page contains a `<script>`, loads anything from another origin, or links to a host that is
not on the allowlist in `build.mjs`.

## Layout

```
site.config.json     the one place for contact, developer name, beta link, dates
build.mjs            builds _site/ from src/ (no dependencies) and checks the output
src/layout.mjs       shared page shell: head, header, footer
src/home.mjs         homepage copy (zh, en) and markup
src/privacy.mjs      privacy policy text (zh, en)
src/terms.mjs        terms of use text (zh, en)
src/notfound.mjs     404 page
src/assets/          home.css (homepage), style.css (the other pages), logo, icons, og.png and og-en.png (share images)
src/assets/home/     homepage screenshots, <name>-light.webp and <name>-dark.webp
.github/workflows/   GitHub Pages deployment (GitHub Actions)
CUSTOM_DOMAIN.md     how rein.somainer.com is connected
```

## Keeping the privacy policy true

Every statement in `src/privacy.mjs` was checked against the app’s source code. When the app changes how it handles
data (a new cloud feature, sync, a hosted service, diagnostics export…), update the policy in the same release and
bump `privacyEffectiveDate`. The policy describes what the app does today; it does not promise that a feature will
never exist.

Where individual facts come from in the app’s code:

- **Section 6, connections opened when the keyboard appears** (cloud option, after consent):
  - Dictation: connection only, no audio or text; closed after 2 minutes unused or when the keyboard is dismissed.
    `WarmTransport.swift` (`maxIdle` = 120 s, `prewarm`, `cool`), `InPlaceDictation.swift` (`keyboardShown`,
    `keyboardGone`), `KeyboardSession.warmTarget`.
  - Typing, while whole-sentence guessing is on: a session prepared with a fixed request (the letters `nihao`) and a few
    seconds of digital silence; closed when the keyboard is dismissed. `LiveTypingClient.swift` (`warmUp`, `burst`,
    `startClock`), `KeyboardViewController.swift` (`setUpGuessing`, `viewWillDisappear`).
- **Section 5, whole-sentence guessing is on by default**: `TypingGuessSettings.enabledDefault`; needs Full Access and
  cloud consent (`TypingGuessSetup.choose`, `CloudConsent.allowsKeyboardLive`). The switch is 设置 › 键盘打字 › 模型推测整句
  (`SettingsView.swift`).
- **Section 3, settings that sync**: `SettingsDomain.swift` (`iPhoneItems`), `SyncedLanguages.swift` (which languages are on for
  voice and the keyboard, and their order; a locked dictation language is kept from the device’s own settings).
- **Section 4, On-device · Smart**: `ModelManifest.swift` (source, size and checksum of each file), `VoiceEngine.swift` (one
  model for dictation, edit instructions and polishing).
- **Section 4, ignoring bystanders**: `SpeakerModel.swift` (the model ships in the app), `BystanderFilter.swift` (audio and
  voiceprints in memory only, cleared when dictation ends), `BystanderSetting.swift` (on by default, this device only).
- **Section 5, selected text**: `HostPick.swift` (`maxUTF16` = 200; password, one-time code and card fields are not read).
- **Section 6, built-in dictionaries**: `KeyboardLexicon.swift` (the Japanese dictionary ships in the app; no download).
- **Sections 3 and 5, vocabulary**: `VocabularyHints.Amount` (40 by default, 120 or none), chosen under 设置 › 词汇表
  (`VocabularyView.swift`); `VocabularyHints` carries terms only.
- **Section 5, guessing sentences online on the Mac**: `Guess.swift` (`beforeChars` = 300), `DeskGuesser.swift` (`hold` =
  300 s), `OnlineGuess.swift` (asked for separately; which fields are left out).
- **Section 5, connecting ahead of dictation on the Mac**: `DialAhead.swift` (three days; `hold` = 120 s, `typingHold` =
  300 s, starts again while you type), `DialWatcher.swift` (never in a password field).
- **Section 3, what stays on the Mac**: `MacSettings.swift` (`MacKeychain`: items are not synchronizable), `NoteDesk.swift` (notes in
  the app’s own folder); the Mac app has no iCloud entitlement and does not link the sync code. Text written into other apps:
  `WrittenHistory.swift` (`retention` = 7 days), cleared with 清除记录 under 设置 › 隐私和记录 (`SettingsView.swift`).
- **Section 5, what is sent while you dictate on the Mac**: `MacSession.swift` (`HostInfo`: the app’s name, 120 characters before the
  cursor), `WriteRouting.swift` (`skipSecure`: password fields).
- **Section 9, moving the Mac app to the Trash**: data is in `~/Library` (`NoteDesk.swift`, `WrittenHistory.swift`, the typing and
  vocabulary group folders); macOS leaves it and the Keychain items in place.
- **Section 8, AI tools you connect**: `AgentTools.swift` (words and readings only); on the Mac `AgentToolsView.swift` (off by
  default); on the iPhone `AgentToolsService.swift` (off by default, listens only while the app is in front), `AgentGate`
  (each tool is approved once), `AgentListener.swift` (TLS, no cellular), `AgentName.swift` (the service is named Rein).
- **Section 3, connected AI tools**: `AgentKeychain.swift` (this device only), `AgentToolsService.swift`
  (`forgetPreviousInstall`).
- **Section 3, off-center taps**: `TouchMemory.swift` (averages per key and refused letters; cleared with 清空打字记录).
- **Section 9, deleting notes**: `NoteHome.swift` (swipe), `NotePage.swift` (删除便签).

## Where the examples on the homepage come from

The people, the project and the words under “词库不在大，在新 / Your dictionary keeps up with you” are made up. What the
page says the keyboard puts first is what it really puts first:

- **Left, a word fixed once**: `mingtianwenhuli` gives 明天问护理 on a fresh keyboard. After it was written, deleted and
  written again as 胡莉, `hulishuokeyi` gives 胡莉说可以 first; before, 护理说可以. Checked with the engine of Mac 0.3.3 and
  iPhone build 27 (`WordLearning.swift`).
- **Right, words added by an AI tool**: first candidate for the same letters without and with the words, same engine
  (`VocabularyIndex.swift`). 2 → 35 of 38 is a run of Claude Code on the test project in the app’s repository.
- **Connecting AI tools on the iPhone**: iPhone build 29 or later (`AgentToolsPage.swift`: same Wi-Fi, Rein open;
  `AgentConsent.swift`: approved on the phone).
