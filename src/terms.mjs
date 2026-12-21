import { esc, formatDate, contactLink } from './util.mjs';
import { page, bilingualHeader } from './layout.mjs';

// Terms of Use, Chinese and English on one page (/terms/, English at /terms/#en). Plain and short on purpose.
const EULA = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';

function zh(cfg) {
  const c = contactLink(cfg, 'zh');
  return `
      <article class="policy" id="zh" lang="zh-Hans" aria-labelledby="zh-title">
        <h1 id="zh-title">驭言使用条款</h1>
        <p class="policy-meta">生效日期：${formatDate(cfg.termsEffectiveDate, 'zh')}<span aria-hidden="true"> · </span>开发者：${esc(cfg.developer.zh)}<span aria-hidden="true"> · </span>联系方式：${c}</p>

        <div class="tldr">
          <h2>简短版</h2>
          <p>驭言按现状提供，现在还是测试版。你连接的模型服务由它的运营方提供，账户、Key 和费用由你负责。AI 生成的内容可能出错，发出去之前请检查。</p>
        </div>

        <section id="zh-1">
          <h2>1. 这些条款</h2>
          <p>使用 iPhone 应用「驭言」（Rein）和驭言键盘，即表示你同意这些条款。Apple 的标准<a href="${EULA}">《许可应用最终用户许可协议》</a>（EULA）适用于驭言，这些条款是对它的补充。驭言怎样处理你的数据，见<a href="../privacy/">隐私政策</a>。</p>
        </section>

        <section id="zh-2">
          <h2>2. 测试版，按现状提供</h2>
          <p>驭言现在是测试版，按「现状」提供。功能可能改变、出错或暂停，我们不保证它一直可用或没有错误。重要的内容请自己另外保存一份。</p>
        </section>

        <section id="zh-3">
          <h2>3. 你自己的模型服务</h2>
          <ul>
            <li>在云端方式里，你可以填写自己的模型服务地址和 Key。这项服务由它的运营方提供，不是开发者提供的。</li>
            <li>你要对自己在该服务上的账户和 Key 负责，遵守该服务的条款，并承担它向你收取的费用。</li>
            <li>你的 Key 存在你的 iPhone 上（打开「iCloud 同步」时也存在你自己的 iCloud 钥匙串里，见<a href="../privacy/">隐私政策</a>），只发给它所属的服务，不会发给开发者。</li>
          </ul>
        </section>

        <section id="zh-4">
          <h2>4. AI 生成的内容可能出错</h2>
          <p>转写、修改、润色、打字猜测和回答都由模型生成，可能不准确或不合适。发送或使用之前，请自己检查一遍。开发者不对第三方服务的可用性、数据处理或输出负责。</p>
        </section>

        <section id="zh-5">
          <h2>5. 责任限制</h2>
          <p>在适用法律允许的范围内，开发者不对因使用或无法使用驭言造成的损失承担责任。这些条款不影响你依照当地法律享有、且不能通过约定排除的权利。</p>
        </section>

        <section id="zh-6">
          <h2>6. 条款变更</h2>
          <p>我们可能会更新这些条款，届时会修改本页顶部的生效日期。</p>
        </section>

        <section id="zh-7">
          <h2>7. 联系我们</h2>
          <p>对这些条款有疑问，请通过 ${c} 联系开发者。</p>
        </section>
      </article>`;
}

function en(cfg) {
  const c = contactLink(cfg, 'en');
  return `
      <article class="policy" id="en" lang="en" aria-labelledby="en-title">
        <h1 id="en-title">Rein Terms of Use</h1>
        <p class="policy-meta">Effective ${formatDate(cfg.termsEffectiveDate, 'en')}<span aria-hidden="true"> · </span>Developer: ${esc(cfg.developer.en)}<span aria-hidden="true"> · </span>Contact: ${c}</p>

        <div class="tldr">
          <h2>The short version</h2>
          <p>Rein is provided as is, and it is a beta. A model service you connect is provided by its operator; your account, key and charges there are your responsibility. AI output can be wrong, so check it before you send it.</p>
        </div>

        <section id="en-1">
          <h2>1. These terms</h2>
          <p>By using the iPhone app Rein (<span lang="zh-Hans">驭言</span>) and the Rein keyboard, you agree to these terms. Apple’s standard <a href="${EULA}">Licensed Application End User License Agreement</a> (EULA) applies to Rein; these terms supplement it. How Rein handles your data is described in the <a href="../privacy/#en">Privacy Policy</a>.</p>
        </section>

        <section id="en-2">
          <h2>2. A beta, provided as is</h2>
          <p>Rein is a beta and is provided “as is”. Features may change, break or be paused, and we don’t promise that it will always be available or free of errors. Keep your own copy of anything important.</p>
        </section>

        <section id="en-3">
          <h2>3. Your own model service</h2>
          <ul>
            <li>With the cloud engine, you can enter your own model service address and key. That service is provided by its operator, not by the developer.</li>
            <li>You are responsible for your account and key with that service, for following its terms, and for any charges it bills you.</li>
            <li>Your key is stored on your iPhone (and, when iCloud Sync is on, in your own iCloud Keychain; see the <a href="../privacy/#en">Privacy Policy</a>) and is sent only to the service it belongs to, never to the developer.</li>
          </ul>
        </section>

        <section id="en-4">
          <h2>4. AI output can be wrong</h2>
          <p>Transcriptions, edits, polishing, typing guesses and answers are produced by models and can be inaccurate or inappropriate. Check them before you send or rely on them. The developer is not responsible for the availability, data handling or output of third-party services.</p>
        </section>

        <section id="en-5">
          <h2>5. Limitation of liability</h2>
          <p>To the extent permitted by applicable law, the developer is not liable for losses arising from your use of, or inability to use, Rein. Nothing in these terms limits rights you have under local law that cannot be excluded by agreement.</p>
        </section>

        <section id="en-6">
          <h2>6. Changes</h2>
          <p>We may update these terms; when we do, we will change the effective date at the top of this page.</p>
        </section>

        <section id="en-7">
          <h2>7. Contact</h2>
          <p>Questions about these terms? Contact the developer through ${c}.</p>
        </section>
      </article>`;
}

export function terms(cfg) {
  const root = '../';
  return page({
    cfg, lang: 'zh', root,
    path: '/terms/',
    title: '使用条款 Terms of Use — 驭言 Rein',
    description: '驭言（Rein）使用条款：测试版按现状提供；你自己的模型服务由其运营方提供；AI 内容可能出错。Rein Terms of Use: a beta provided as is; your own model service; AI output can be wrong.',
    header: bilingualHeader(),
    main: `
    <div class="wrap prose-wrap">
${zh(cfg)}
${en(cfg)}
    </div>`,
    bilingual: true,
    bodyClass: 'bilingual',
  });
}
