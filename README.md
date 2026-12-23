# rein-site

Homepage, privacy policy and terms of use for **驭言 Rein**, the iPhone voice notes app and keyboard.

- Homepage: <https://rein.somainer.com/> (中文) · <https://rein.somainer.com/en/> (English)
- Privacy policy: <https://rein.somainer.com/privacy/> (中文 and English on one page; English at `#en`)
- Terms of use: <https://rein.somainer.com/terms/> (same layout; English at `#en`)

Plain HTML and CSS. No JavaScript, no web fonts, no analytics, nothing loaded from another origin.

## Change the contact, developer name or beta link

Everything that is not decided yet lives in [`site.config.json`](site.config.json):

| Key | What it does |
|---|---|
| `developer.zh` / `developer.en` | Developer name in the footer, the privacy policy and the terms |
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
src/assets/          style.css, logo, icons, screenshots (shots/<name>-light.webp and <name>-dark.webp, real app screenshots)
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
  (`SettingsView.swift`); these labels are in Chinese in the English interface too.
- **Sections 3 and 5, vocabulary**: `VocabularyHints.Amount` (40 by default, 120 or none), chosen under 设置 › 词汇表
  (`VocabularyView.swift`); `VocabularyHints` carries terms only.
- **Section 5, guessing sentences online on the Mac**: `Guess.swift` (`beforeChars` = 300), `DeskGuesser.swift` (`hold` =
  300 s), `OnlineGuess.swift` (asked for separately; which fields are left out).
- **Section 5, connecting ahead of dictation on the Mac**: `DialAhead.swift`, `WarmTransport.swift` (`maxIdle` = 120 s).
- **Section 8, AI tools you connect on the Mac**: `AgentTools.swift` (words and readings only), `AgentToolsView.swift` (off by
  default).
