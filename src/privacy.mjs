import { esc, formatDate, contactLink } from './util.mjs';
import { page, bilingualHeader } from './layout.mjs';

// The privacy policy, Chinese and English on one page (/privacy/, English at /privacy/#en).
// Every statement is checked against the app's source; README.md lists the facts and where each one comes from.
// Wording for features that may still change (consent prompt, Live typing guess, diagnostics export) is written so it
// stays true whether or not they are in a given build.

function zh(cfg) {
  const c = contactLink(cfg, 'zh');
  return `
      <article class="policy" id="zh" lang="zh-Hans" aria-labelledby="zh-title">
        <h1 id="zh-title">驭言隐私政策</h1>
        <p class="policy-meta">生效日期：${formatDate(cfg.privacyEffectiveDate, 'zh')}<span aria-hidden="true"> · </span>开发者：${esc(cfg.developer.zh)}<span aria-hidden="true"> · </span>联系方式：${c}</p>

        <div class="tldr">
          <h2>简短版</h2>
          <p>驭言不需要账号，没有广告，也没有统计和追踪。开发者不运营任何接收你语音或文字的服务器，手里没有你的数据。用本地方式时，声音和文字只在你的 iPhone 上处理；用云端方式时，它们只会从你的 iPhone 直接发到你自己填写的服务。</p>
        </div>

        <nav class="toc" aria-label="目录">
          <ol>
            <li><a href="#zh-1">适用范围</a></li>
            <li><a href="#zh-2">开发者收集的数据</a></li>
            <li><a href="#zh-3">留在你 iPhone 上的数据</a></li>
            <li><a href="#zh-4">本地方式</a></li>
            <li><a href="#zh-5">云端方式（可选）</a></li>
            <li><a href="#zh-6">驭言键盘</a></li>
            <li><a href="#zh-7">麦克风和语音识别</a></li>
            <li><a href="#zh-8">第三方</a></li>
            <li><a href="#zh-9">保存期限和删除</a></li>
            <li><a href="#zh-10">撤回同意和你的选择</a></li>
            <li><a href="#zh-11">儿童</a></li>
            <li><a href="#zh-12">政策变更</a></li>
            <li><a href="#zh-13">联系我们</a></li>
          </ol>
        </nav>

        <section id="zh-1">
          <h2>1. 适用范围</h2>
          <p>本政策说明「驭言」（英文名 Rein）的 iPhone 应用、驭言键盘，以及 Mac 应用和它的输入法怎样处理你的信息，也适用于测试版和预览版。文中的「我们」「开发者」指驭言的开发者 ${esc(cfg.developer.zh)}。使用驭言还适用<a href="../terms/">使用条款</a>。</p>
        </section>

        <section id="zh-2">
          <h2>2. 开发者收集的数据：没有</h2>
          <ul>
            <li>驭言不需要注册或登录，没有账号。</li>
            <li>驭言不含广告，也没有接入任何第三方统计、崩溃收集、广告或追踪工具；不读取广告标识符，不跨 App 或网站追踪你。</li>
            <li>开发者不运营任何会经过你的语音或文字的服务器。iCloud 同步用的是 Apple 的 iCloud，数据在你自己的账户里，不经过开发者。安装包里没有预置任何服务地址或密钥：除了 iCloud 同步，驭言只连接你自己填写的地址（第 5 节），以及你要求下载时的下载来源（第 4 节）。</li>
            <li>因此开发者看不到、也不保存你的录音、文字、便签、设置或使用情况，更不会出售或分享。</li>
          </ul>
        </section>

        <section id="zh-3">
          <h2>3. 留在你 iPhone 上的数据</h2>
          <p>为了工作，驭言会在你的手机上保存下面这些内容。它们不会发给开发者。</p>
          <ul>
            <li><strong>录音</strong>：麦克风的声音只在听写时实时处理，驭言不会把录音存成文件。</li>
            <li><strong>便签和历史（包括历史版本）</strong>：存在这台 iPhone 上驭言自己的存储区（App 和键盘共用的 App Group）里，标记为不进 iCloud 备份。打开「iCloud 同步」（默认打开，可在 设置 › iCloud 同步 里关闭）时，还会存进你自己 Apple 账户的 iCloud 私有数据库（CloudKit），只用来和登录同一个 Apple 账户的其他设备同步；这份数据由 Apple 保管并加密，开发者无法读取，也不会上传给开发者。</li>
            <li><strong>服务地址和 Key</strong>：存在 iPhone 的钥匙串里，不写进日志。打开「iCloud 同步」时放在 iCloud 钥匙串里，由 Apple 端到端加密，同步到你登录同一个 Apple 账户的其他设备；关闭后，这台设备上的只留在本机、不再同步（iCloud 钥匙串里原有的那份不会被删掉，见第 9 节）。</li>
            <li><strong>设置</strong>：听写方式、语音和键盘用哪些语言、各种开关等普通设置。打开「iCloud 同步」时，模型名、润色、纠错强度、提示音、键盘和打字推测的开关，以及语音和键盘的语言开关与顺序等普通设置经你自己的 iCloud 同步；听写方式、在这台设备上固定的听写语言、云端同意等只和这台设备有关的设置不同步。下载的本地模型、识别资源和键盘词典文件也只留在这台设备上。</li>
            <li><strong>打字习惯</strong>：驭言键盘会记住你选过的候选和打过的新词（最多 3000 条，最久没用的先删），让候选更准。它存在手机上，不进 iCloud 备份，键盘不会把它发出去。打开「iCloud 同步」并给键盘完全访问时，驭言 App 会把它存进你自己的 iCloud、和你的其他设备同步；「清空打字记录」会清掉所有设备上在那以前记下的。</li>
            <li><strong>按偏的键</strong>：为了纠正按偏的键，驭言键盘会在这台设备上记住两样：你按每个字母键平均偏多少，和你不要它纠正的那几串字母。都不上传、不同步，「清空打字记录」时一起删除。</li>
            <li><strong>词汇表</strong>：你加进去的词、读音和说明存在手机上，不进 iCloud 备份。打开「iCloud 同步」时，驭言 App 会把它存进你自己的 iCloud，和你的其他设备同步。「清空打字记录」不会清掉词汇表。</li>
            <li><strong>接上的 AI 工具</strong>：接过哪些工具、最近使用的时间、每一批改了什么，存在手机上，用来给你看和撤销，不同步到 iCloud。打开「iCloud 同步」时，工具加的词和是哪个工具加的，会随词汇表存进你自己的 iCloud。接过的工具的凭证存在钥匙串里；删掉驭言后它可能还留在手机上，重装后第一次打开时清掉。</li>
            <li><strong>下载的模型和识别资源</strong>：见第 4 节。</li>
            <li><strong>诊断记录</strong>：驭言会在手机上保留最近的运行记录，用来排查问题。记录里可能有识别出来的文字、每句话的时长、音量和有音高的比例、剩余内存，以及连接情况，但不会有录音和 Key。只有你自己导出并发给别人时，这些记录才会离开手机。诊断记录不同步到 iCloud。</li>
            <li><strong>在 Mac 上</strong>：便签、词汇表、打字习惯和设置只存在这台 Mac 上，服务地址和 Key 存在这台 Mac 的钥匙串里，都不同步。写进别的 App 的字会在这台 Mac 上留 7 天，方便你找回来，可以在设置里清除。</li>
          </ul>
        </section>

        <section id="zh-4">
          <h2>4. 本地方式</h2>
          <ul>
            <li><strong>本地·听写</strong>：用 Apple 在 iPhone 上运行的语音识别，声音在手机上转成文字，不上传。各语言的识别资源由 iOS 下载和管理，多个 App 共用；你可以在设置里把它交还给系统。</li>
            <li><strong>本地·智能</strong>：在本地用一体化开源音文模型（约 1.6 GB，MLX 格式）直接在设备上完成听写、理解修改指令和润色文字，声音和文字都不离开设备。只有你点了「下载」，才会从 Hugging Face 的公开仓库（huggingface.co）下载，下载后逐个文件校验。下载时 Hugging Face 会像任何网站一样看到你的 IP 地址等请求信息；驭言不会向它发送你的任何内容。模型放在驭言自己的目录里，不进 iCloud 备份，可以在 设置 › 已下载 里随时删除。</li>
            <li><strong>忽略旁人说话</strong>：应用随包内置轻量化本机声纹模型，在听写期间仅于内存中实时比对说话人声音，用来挡掉旁人插话；声纹特征不存盘、不上传、不同步到 iCloud。可在 设置 › 听写 里关闭。</li>
            <li>在驭言键盘里，Apple 智能可用时，驭言可能用 Apple 的设备端模型执行你说的修改指令、帮键盘挑选候选词，同样在 iPhone 上处理。</li>
          </ul>
        </section>

        <section id="zh-5">
          <h2>5. 云端方式（可选，用你自己的服务）</h2>
          <ul>
            <li><strong>不会自己开始</strong>：只有当你选择云端、亲自填写服务地址和 Key，并在 App 提示时确认之后，驭言才会连接云端服务。</li>
            <li><strong>直接连接</strong>：连接从你的 iPhone 直接到你填写的地址，例如某家实时语音模型服务商的接口，用的是你自己的 Key。中间不经过开发者运营的任何服务器。</li>
            <li><strong>听写时发送的内容</strong>：
              <ul>
                <li>麦克风的声音（24 kHz 单声道），从你开始听写到停止、暂停或进入待命为止；</li>
                <li>你正在编辑的文字（当前段落，以及最近写好、还能修改的段落）和你说的修改指令；</li>
                <li>在驭言键盘里听写时，还有输入框回车键的类型（例如「发送」）、输入框里光标前最多 60 个字符，以及你当前在输入框里选中的文字（最多 200 个字符），帮助模型理解上下文并按指令替换。在 iPhone 和 iPad 上，驭言不会发送你正在用的是哪个 App。</li>
                <li>词汇表里的一部分词，用来把人名、术语写对。默认最多 40 个，可以在 设置 › 词汇表 里改成最多 120 个，或者不发。键盘用云端推测整句时，也会发和你正在拼的字母对得上的词。只发词，不发读音和说明。</li>
              </ul>
            </li>
            <li><strong>在 Mac 上听写时</strong>：还会发送你正在用的 App 的名字，和输入框里光标前最多 120 个字符，帮助模型理解上下文。光标在密码框里时不听写。</li>
            <li><strong>文本模型（可选）</strong>：如果你另外配置了一个文本模型来润色和改写，要处理的文字和你的指令会发到你为它填写的地址。点「测试连接」时，驭言会向这个地址请求模型列表，并发送一次很短的测试请求。</li>
            <li><strong>键盘里的云端功能</strong>：用云端方式、并且你同意过发送时，驭言键盘的「模型推测整句」默认开着，可以在设置里关掉。开着时，你正在拼写的字母和光标附近的一段文字会发到你设置的服务。</li>
            <li><strong>Mac 上打字时联网猜整句</strong>：在 Mac 上用驭言打字时，「联网猜整句」会先单独问你，同意后才开始用，随时能关。开着时，打字停一下，驭言会把正在拼的字母和光标前最多 300 个字符发到你填写的服务。密码框、终端、代码编辑器里不发，认不出输入框是什么时也不发。为它开的连接在你停下 5 分钟后断开。</li>
            <li><strong>Mac 上听写的提前连接</strong>：最近三天内听写过时，驭言会在你听写结束后，或光标在能写字的输入框里时，提前连上你填写的服务；你一直打字就一直连着，停下来最多五分钟后断开。这时只发送连接所需的地址、模型名和 Key，不发送声音或文字。光标在密码框里时不提前连接。</li>
            <li><strong>由你选择的服务</strong>：这些服务按它们自己的条款和隐私政策处理数据，包括保存多久。开发者访问不到这些数据，也无法控制它们。使用前请先读一读该服务的隐私政策。</li>
            <li><strong>加密</strong>：请尽量使用 wss:// 或 https:// 开头的加密地址。驭言也接受 ws:// 或 http:// 地址（例如局域网里的服务），这类连接不加密。连接局域网里的地址时，iOS 可能会请求「本地网络」权限。</li>
          </ul>
        </section>

        <section id="zh-6">
          <h2>6. 驭言键盘</h2>
          <ul>
            <li>打字在设备上完成：拼音、日语罗马音和英文的转换用键盘自带的词库，不开「完全访问」也能用。不开「完全访问」时，iOS 不允许键盘联网。</li>
            <li>「完全访问」让键盘和驭言 App 共用一小块存储，用来把你说的话写进输入框并就地修改，也让键盘能联网，并在需要时打开驭言 App。</li>
            <li>用云端方式、并且你同意过发送时，在键盘上听写默认由键盘自己收音，直接连到你填写的服务，不经过驭言 App，也不经过开发者；可以在 设置 › 键盘 里关掉「免跳转听写」。用本地方式、还没同意云端、没允许麦克风，或者键盘收不到声音时，由驭言 App 收音。</li>
            <li>用云端方式、并且你同意过发送时，键盘出现后会先为听写连上你填写的服务，这样点麦克风就能马上开始。这条连接会用到你的 Key，不发送声音和文字；2 分钟没用到，或者收起键盘，就会断开。开着「模型推测整句」时，键盘还会为打字另开一条连接，先发一条固定的测试内容和一小段静音来准备，里面没有你的声音和文字；收起键盘时断开。</li>
            <li>在密码等安全输入框里，iOS 会自动换回系统键盘，驭言键盘读不到这些内容。</li>
            <li>打字习惯存在手机上，键盘不会把它发出去；打开「iCloud 同步」并给键盘完全访问时，由驭言 App 经你自己的 iCloud 同步（第 3 节）。</li>
          </ul>
        </section>

        <section id="zh-7">
          <h2>7. 麦克风和语音识别</h2>
          <ul>
            <li>打开驭言不会自动开麦克风。只有你点了「开始听写」或驭言键盘上的麦克风，才会开始收音；麦克风开着时，屏幕顶部有橙色标记。</li>
            <li>在驭言里听写时，App 进入后台或锁屏就会停止收音。</li>
            <li>在键盘里收音时，收起键盘、换输入框、锁屏、来电，或者 3 分钟没说话，听写都会结束并关闭麦克风，没有待命。</li>
            <li>由驭言 App 在后台收音时，3 分钟没说话后，听写会结束，或者按你的设置进入「待命」（默认 15 分钟，可选不待命、5、15 或 30 分钟）。待命时驭言断开服务、丢掉声音、不再发送任何内容，只是麦克风保持打开（橙色标记仍然亮着），方便你在键盘上点一下接着说。点「结束」、来电或其他 App 占用麦克风、锁屏、关掉驭言时，听写会立即结束并关闭麦克风。</li>
            <li>「语音识别」权限用于本地方式的设备端识别。麦克风和语音识别权限都可以随时在 iOS 设置 › 驭言 里关闭。</li>
          </ul>
        </section>

        <section id="zh-8">
          <h2>8. 第三方</h2>
          <p>驭言没有接入任何第三方统计、广告或追踪工具，开发者也不会把你的数据交给任何第三方。只有下面几种情况，别的公司会收到信息：</p>
          <ul>
            <li><strong>你自己选的云端服务</strong>：收到第 5 节所说的内容，按你和它之间的条款处理。</li>
            <li><strong>Hugging Face</strong>：只在你下载本地·智能模型时，收到普通的下载请求。</li>
            <li><strong>Apple</strong>：iOS 负责下载语音识别资源，Apple 的设备端模型在手机上运行。如果你通过 TestFlight 安装并选择发送反馈或崩溃报告，Apple 会把它们转给开发者；如果你在 iOS 里选择与 App 开发者共享分析数据，Apple 可能向开发者提供汇总的使用和崩溃信息。这些由 Apple 的隐私政策约束。</li>
            <li><strong>Apple（iCloud）</strong>：打开「iCloud 同步」时，便签、设置、打字习惯和词汇表存进你自己 Apple 账户的 iCloud 私有数据库，服务地址和 Key 存进 iCloud 钥匙串，按 Apple 的隐私政策处理；开发者看不到。</li>
            <li><strong>你接上的 AI 工具</strong>：在 iPhone 或 Mac 上打开「让其他 AI 工具整理词汇表」后（默认关），你接上的 AI 工具能读到词汇表里的词和读音，可能会发给它自己的模型。它读不到你写的说明，也读不到便签、听写、打字记录和 Key。在 iPhone 上，每个工具第一次连接都要你同意，随时能断开；它从你的局域网直接连到驭言，连接加密，不经过开发者，只有驭言开在屏幕上时才连得上。打开时，同一个网络里的设备能看到有一台设备在提供名叫 Rein 的服务，看不到词汇表。</li>
          </ul>
          <p>如果将来驭言需要和第三方共享你的数据（例如开发者提供的托管服务），我们会先更新本政策，在 App 里说明并征得你的同意，并要求对方提供不低于本政策的保护。</p>
        </section>

        <section id="zh-9">
          <h2>9. 保存期限和删除</h2>
          <ul>
            <li>开发者不保存你的任何数据，所以我们这边没有需要删除的数据。</li>
            <li>便签会一直保留，直到你删除（在便签列表里左滑删除，或者打开便签点「删除便签」）。下载的模型可以在 设置 › 已下载 里删除，识别资源可以交还系统。诊断记录只保留最近的一段，旧的会被新的挤掉。</li>
            <li>删除驭言 App 时，iOS 会删除这台设备上的便签、设置、打字习惯、词汇表和下载的模型；iCloud 里的副本还在，可以在 iOS 设置 › [你的名字] › iCloud › 管理账户储存空间 › 驭言 里删除。</li>
            <li>在 Mac 上把驭言拖进废纸篓，不会删掉便签、词汇表、打字习惯和设置，它们还在你的「资源库」文件夹里；服务地址和 Key 还在钥匙串里。</li>
            <li>钥匙串里的服务地址和 Key 在删除 App 后可能仍被 iOS 保留；打开过 iCloud 同步时它们也在 iCloud 钥匙串里。想彻底删除，请在删除 App 之前，到驭言的设置里清空地址和 Key 并保存（开着 iCloud 同步时会一起从 iCloud 钥匙串删掉）。</li>
            <li>云端服务那边的数据由该服务保存和删除，请按它的政策联系它。</li>
          </ul>
        </section>

        <section id="zh-10">
          <h2>10. 撤回同意和你的选择</h2>
          <ul>
            <li><strong>停用云端</strong>：在 设置 › 语音引擎 里换成本地·听写或本地·智能，驭言就不再连接云端服务；也可以清空服务地址和 Key、关掉文本模型。</li>
            <li><strong>撤回同意</strong>：在 设置 › 隐私 里点「撤回同意」，驭言就不再把内容发到云端，并换成本地·听写。</li>
            <li><strong>键盘</strong>：关掉驭言键盘的「完全访问」，或在 iOS 设置 › 通用 › 键盘 里移除驭言键盘。键盘里借助云端的功能可以随时关掉。</li>
            <li><strong>权限</strong>：在 iOS 设置 › 驭言 里关闭麦克风或语音识别权限。</li>
            <li><strong>提问和请求</strong>：随时可以通过 ${c} 联系我们。开发者不持有你的数据，我们会告诉你怎样在手机上自己删除。${cfg.contact.publicChannel ? '请注意：这个渠道是公开的，请不要在里面贴出个人信息、Key 或便签内容。' : ''}</li>
          </ul>
        </section>

        <section id="zh-11">
          <h2>11. 儿童</h2>
          <p>驭言是通用的写作工具，不是专门为儿童设计的。开发者不收集任何人的个人信息，包括儿童。如果孩子要用云端方式，请家长先确认所选服务对使用者年龄的要求。</p>
        </section>

        <section id="zh-12">
          <h2>12. 政策变更</h2>
          <p>本政策描述的是驭言现在的做法。新功能改变数据的处理方式时，我们会在它上线时更新本页，并修改顶部的生效日期。如果变化会影响你的数据怎样被使用（例如开始收集或共享数据），我们会在生效前在 App 里说明，并在需要时重新征得你的同意。</p>
        </section>

        <section id="zh-13">
          <h2>13. 联系我们</h2>
          <p>关于本政策或驭言的隐私问题，请通过 ${c} 联系开发者。</p>
        </section>
      </article>`;
}

function en(cfg) {
  const c = contactLink(cfg, 'en');
  return `
      <article class="policy" id="en" lang="en" aria-labelledby="en-title">
        <h1 id="en-title">Rein Privacy Policy</h1>
        <p class="policy-meta">Effective ${formatDate(cfg.privacyEffectiveDate, 'en')}<span aria-hidden="true"> · </span>Developer: ${esc(cfg.developer.en)}<span aria-hidden="true"> · </span>Contact: ${c}</p>

        <div class="tldr">
          <h2>The short version</h2>
          <p>Rein needs no account and has no ads, analytics or tracking. The developer runs no server that receives your voice or text, and holds none of your data. With an on-device engine, audio and text are processed only on your iPhone. With the cloud engine, they go straight from your iPhone to the service you entered yourself.</p>
        </div>

        <nav class="toc" aria-label="Contents">
          <ol>
            <li><a href="#en-1">Scope</a></li>
            <li><a href="#en-2">Data the developer collects</a></li>
            <li><a href="#en-3">Data that stays on your iPhone</a></li>
            <li><a href="#en-4">On-device engines</a></li>
            <li><a href="#en-5">Cloud engine (optional)</a></li>
            <li><a href="#en-6">The Rein keyboard</a></li>
            <li><a href="#en-7">Microphone and speech recognition</a></li>
            <li><a href="#en-8">Third parties</a></li>
            <li><a href="#en-9">Retention and deletion</a></li>
            <li><a href="#en-10">Withdrawing consent and your choices</a></li>
            <li><a href="#en-11">Children</a></li>
            <li><a href="#en-12">Changes to this policy</a></li>
            <li><a href="#en-13">Contact</a></li>
          </ol>
        </nav>

        <section id="en-1">
          <h2>1. Scope</h2>
          <p>This policy explains how Rein (<span lang="zh-Hans">驭言</span>) handles your information in its iPhone app, the Rein keyboard, and the Mac app with its input method, including beta and preview versions. “We” and “the developer” mean Rein’s developer, ${esc(cfg.developer.en)}. Using Rein is also subject to the <a href="../terms/#en">Terms of Use</a>.</p>
        </section>

        <section id="en-2">
          <h2>2. Data the developer collects: none</h2>
          <ul>
            <li>Rein has no accounts. There is nothing to sign up for or log in to.</li>
            <li>Rein contains no ads and no third-party analytics, crash reporting, advertising or tracking tools. It does not read the advertising identifier and does not track you across apps or websites.</li>
            <li>The developer runs no server that your voice or text passes through. iCloud sync uses Apple’s iCloud: the data stays in your own account and does not pass through the developer. No service address or key is built into the app: apart from iCloud sync, Rein connects only to addresses you enter yourself (section 5) and to download sources when you ask for a download (section 4).</li>
            <li>So the developer does not see or store your recordings, text, notes, settings or usage, and does not sell or share them.</li>
          </ul>
        </section>

        <section id="en-3">
          <h2>3. Data that stays on your iPhone</h2>
          <p>To work, Rein keeps the following on your phone. None of it is sent to the developer.</p>
          <ul>
            <li><strong>Audio</strong>: microphone audio is processed live while you dictate. Rein does not save recordings to files.</li>
            <li><strong>Notes and history (including earlier versions)</strong>: stored on this iPhone in Rein’s own storage (an App Group shared by the app and the keyboard) and excluded from iCloud Backup. When <span lang="zh-Hans">iCloud 同步</span> (iCloud Sync) is on (it is on by default and can be turned off under Settings › <span lang="zh-Hans">iCloud 同步</span>), they are also stored in the private iCloud database (CloudKit) of your own Apple Account, used only to sync with your other devices signed in to the same Apple Account. Apple keeps this data encrypted; the developer cannot read it, and it is not uploaded to the developer.</li>
            <li><strong>Service addresses and keys</strong>: stored in the iPhone Keychain and not written to logs. When iCloud Sync is on, they are kept in iCloud Keychain, end-to-end encrypted by Apple, and synced to your other devices signed in to the same Apple Account. When you turn it off, this device keeps them only on the device and stops syncing them (the copy already in iCloud Keychain is not deleted; see section 9).</li>
            <li><strong>Settings</strong>: engine choice, the languages you use for voice and the keyboard, toggles and similar preferences. When iCloud Sync is on, ordinary settings such as model names, polishing, correction strength, sounds, the keyboard and typing-guess toggles, and which languages are on for voice and the keyboard and their order sync through your own iCloud. Settings that only concern this device, such as the engine choice, a dictation language you lock on this device, and cloud consent, do not sync. Downloaded on-device models, speech assets and keyboard dictionary files also stay on this device.</li>
            <li><strong>Typing habits</strong>: the Rein keyboard remembers candidates you picked and new words you typed (up to 3,000 entries; the least recently used go first) to rank suggestions better. It is kept on the phone, excluded from iCloud Backup, and the keyboard does not send it anywhere. When iCloud Sync is on and the keyboard has Full Access, the Rein app stores it in your own iCloud and syncs it with your other devices; <span lang="zh-Hans">清空打字记录</span> (Clear Typing History) clears what was recorded before then on all your devices.</li>
            <li><strong>Off-center taps</strong>: to correct off-center taps, the Rein keyboard remembers two things on this device: how far off your taps land on each letter key on average, and the letter sequences you told it not to correct. Neither is uploaded or synced, and both are deleted when you clear your typing history.</li>
            <li><strong>Vocabulary</strong>: the words you add, with their readings and notes, are stored on your iPhone and left out of iCloud backups. When iCloud Sync is on, the Rein app keeps them in your own iCloud and syncs them with your other devices. <span lang="zh-Hans">清空打字记录</span> (Clear Typing History) does not remove them.</li>
            <li><strong>Connected AI tools</strong>: which tools you connected, when each was last used, and what each batch changed are kept on your iPhone so that you can review and undo the changes. They do not sync to iCloud. When iCloud Sync is on, the words a tool adds, and which tool added them, are stored with your vocabulary in your own iCloud. The credentials of connected tools are kept in the keychain; they may stay on the phone after you delete Rein and are removed the first time you open it after reinstalling.</li>
            <li><strong>Downloaded model and speech assets</strong>: see section 4.</li>
            <li><strong>Diagnostics</strong>: Rein keeps a record of recent activity on the phone to help track down problems. It may contain recognized text, the length, loudness and share of pitched sound of each sentence, the memory left, and connection events, but not audio or keys. It leaves the phone only if you export it and send it to someone yourself. Diagnostics do not sync to iCloud.</li>
            <li><strong>On the Mac</strong>: notes, vocabulary, typing habits and settings are stored only on this Mac, and service addresses and keys in this Mac’s Keychain; none of them are synced. Text that Rein writes into other apps is kept on this Mac for 7 days so that you can find it again. You can clear it in Settings.</li>
          </ul>
        </section>

        <section id="en-4">
          <h2>4. On-device engines</h2>
          <ul>
            <li><strong>On-device · Dictation</strong> uses Apple’s speech recognition running on your iPhone. Your voice is turned into text on the phone and is not uploaded. Speech assets for each language are downloaded and managed by iOS and shared between apps; you can hand them back to the system in Settings.</li>
            <li><strong>On-device · Smart</strong> uses an open-source unified audio-text model (about 1.6 GB, MLX format) running on your device for dictation, spoken edit instructions and polishing. Neither your audio nor your text leaves the device. The model is downloaded only after you tap <span lang="zh-Hans">下载</span> (Download), from a public repository on Hugging Face (huggingface.co), with every file checked after download. Like any website, Hugging Face sees request information such as your IP address; Rein sends it none of your content. The model is kept in Rein’s own folder, excluded from iCloud Backup, and can be deleted at any time under Settings › <span lang="zh-Hans">已下载</span> (Downloaded).</li>
            <li><strong>Ignore bystanders</strong>: Rein bundles a lightweight on-device voiceprint model that compares speakers in memory only while you dictate, to keep nearby voices out of your text. Voiceprints are never written to disk, uploaded, or synced to iCloud. You can turn this off in Settings › <span lang="zh-Hans">听写</span> (Dictation).</li>
            <li>In the Rein keyboard, when Apple Intelligence is available, Rein may use Apple’s on-device model to carry out spoken edit instructions and to help rank typing candidates. This also runs on the iPhone.</li>
          </ul>
        </section>

        <section id="en-5">
          <h2>5. Cloud engine (optional, your own service)</h2>
          <ul>
            <li><strong>Never on by itself</strong>: Rein connects to a cloud service only after you choose the cloud engine, enter the service address and key yourself, and confirm when the app asks you to.</li>
            <li><strong>Direct connection</strong>: the connection goes straight from your iPhone to the address you entered, for example a realtime speech model provider’s endpoint, using your own key. It does not pass through any server run by the developer.</li>
            <li><strong>What is sent while you dictate</strong>:
              <ul>
                <li>microphone audio (24 kHz mono), from when you start dictating until you stop, pause, or standby begins;</li>
                <li>the text you are editing (the current paragraph and recently written paragraphs that can still be changed) and your spoken edit instructions;</li>
                <li>when dictating with the Rein keyboard, also the type of the text field’s return key (for example “Send”), up to 60 characters before the cursor in that field, and the text you currently have selected in the field (up to 200 characters), to give the model context and carry out edits on the selection. On iPhone and iPad, Rein does not send which app you are typing in.</li>
                <li>some of the words in your vocabulary, so that names and terms are written correctly: up to 40 by default. In Settings › <span lang="zh-Hans">词汇表</span> (Vocabulary) you can raise this to 120 or turn it off. When the keyboard asks your cloud service to predict a sentence, it also sends the words that match the letters you are typing. Only the words are sent, never their readings or notes.</li>
              </ul>
            </li>
            <li><strong>While you dictate on the Mac</strong>, Rein also sends the name of the app you are in and up to 120 characters before the cursor in the text field, to give the model context. It does not dictate while the cursor is in a password field.</li>
            <li><strong>Text model (optional)</strong>: if you also set up a text model for polishing and rewriting, the text to be processed and your instruction are sent to the address you entered for it. When you tap <span lang="zh-Hans">测试连接</span> (Test Connection), Rein asks that address for its model list and sends one very short test request.</li>
            <li><strong>Cloud features in the keyboard</strong>: when you use the cloud option and have agreed to sending, whole-sentence guessing in the Rein keyboard is on by default, and you can turn it off in Settings. While it is on, the letters you are composing and a piece of the text around the cursor are sent to the service you set up.</li>
            <li><strong>Guessing sentences online on the Mac</strong>: when you type with Rein on the Mac, <span lang="zh-Hans">联网猜整句</span> (Guess Sentences Online) asks you separately before it is used, and you can turn it off at any time. While it is on, each time you pause, Rein sends the letters you are composing and up to 300 characters before the cursor to the service you set up. Nothing is sent from password fields, terminals or code editors, or when Rein cannot tell what kind of field it is. The connection it uses closes five minutes after you stop typing.</li>
            <li><strong>Connecting ahead of dictation on the Mac</strong>: if you have dictated within the last three days, Rein connects to the service you set up ahead of time, after you finish dictating or while the cursor is in a text field. It stays connected while you keep typing and disconnects at most five minutes after you stop. It sends only the address, model name and key needed to connect, never audio or text. It does not connect ahead while the cursor is in a password field.</li>
            <li><strong>Services you choose</strong>: these services handle data under their own terms and privacy policies, including how long they keep it. The developer has no access to that data and no control over it. Please read the service’s privacy policy before you use it.</li>
            <li><strong>Encryption</strong>: use encrypted addresses starting with wss:// or https:// where you can. Rein also accepts ws:// or http:// addresses (for example a server on your local network); those connections are not encrypted. iOS may ask for Local Network permission when you connect to an address on your local network.</li>
          </ul>
        </section>

        <section id="en-6">
          <h2>6. The Rein keyboard</h2>
          <ul>
            <li>Typing happens on the device: pinyin, Japanese romaji and English are converted with the keyboard’s built-in dictionaries, and it works without Full Access. Without Full Access, iOS does not let the keyboard use the network.</li>
            <li>Full Access lets the keyboard share a small storage area with the Rein app, so it can write what you say into the text field and edit it in place. It also lets the keyboard use the network and open the Rein app when needed.</li>
            <li>When you use the cloud option and have agreed to sending, dictation on the keyboard is by default recorded by the keyboard itself, which connects directly to the service you entered, without going through the Rein app or the developer. You can turn this off under Settings › <span lang="zh-Hans">键盘</span> (Keyboard) › <span lang="zh-Hans">免跳转听写</span> (Dictate Without Switching Apps). The Rein app records instead when you use an on-device option, have not agreed to the cloud option, have not allowed the microphone, or the keyboard receives no sound.</li>
            <li>When you use the cloud option and have agreed to sending, the keyboard connects to the service you entered as soon as it appears, so dictation can start right after you tap the microphone. This connection uses your key and sends no audio or text. It closes when you dismiss the keyboard, or after 2 minutes without use. If whole-sentence guessing is on, the keyboard also opens a second connection for typing. To get ready, it sends a fixed test message and a moment of silence, with none of your audio or text. It closes when you dismiss the keyboard.</li>
            <li>In password and other secure fields, iOS switches back to the system keyboard, so the Rein keyboard cannot read them.</li>
            <li>Typing habits are kept on the phone, and the keyboard does not send them anywhere. When iCloud Sync is on and the keyboard has Full Access, the Rein app syncs them through your own iCloud (section 3).</li>
          </ul>
        </section>

        <section id="en-7">
          <h2>7. Microphone and speech recognition</h2>
          <ul>
            <li>Opening Rein does not turn on the microphone. Recording starts only when you tap <span lang="zh-Hans">开始听写</span> (Start Dictation) or the mic on the Rein keyboard; while the microphone is on, iOS shows an orange indicator at the top of the screen.</li>
            <li>When you dictate in the Rein app, recording stops as soon as the app goes to the background or the screen locks.</li>
            <li>When the keyboard itself is recording, dictation ends and the microphone turns off when you dismiss the keyboard, move to another text field, lock the screen, get a call, or do not speak for 3 minutes. There is no standby.</li>
            <li>When the Rein app records in the background for the keyboard, after 3 minutes without speech, dictation ends, or enters standby if you have it turned on (15 minutes by default; you can choose off, 5, 15 or 30 minutes). In standby, Rein disconnects from the service, discards audio and sends nothing; only the microphone stays on (the orange indicator stays lit) so you can tap the keyboard mic and keep talking. Dictation ends and the microphone turns off immediately when you tap <span lang="zh-Hans">结束</span> (End), when a call or another app takes the microphone, when the screen locks, or when Rein is closed.</li>
            <li>Speech Recognition permission is used for on-device recognition. You can turn off Microphone and Speech Recognition access at any time in iOS Settings › Rein.</li>
          </ul>
        </section>

        <section id="en-8">
          <h2>8. Third parties</h2>
          <p>Rein includes no third-party analytics, advertising or tracking tools, and the developer does not give your data to any third party. Other companies receive information only in these cases:</p>
          <ul>
            <li><strong>The cloud service you chose</strong> receives what section 5 describes, under the terms between you and that service.</li>
            <li><strong>Hugging Face</strong> receives an ordinary download request, only when you download the On-device · Smart model.</li>
            <li><strong>Apple</strong>: iOS downloads speech recognition assets, and Apple’s on-device models run on the phone. If you install through TestFlight and choose to send feedback or crash reports, Apple passes them to the developer. If you choose in iOS to share analytics with app developers, Apple may give the developer aggregated usage and crash information. Apple’s privacy policy governs these.</li>
            <li><strong>Apple (iCloud)</strong>: when iCloud Sync is on, notes, settings, typing habits and vocabulary are stored in the private iCloud database of your own Apple Account, and service addresses and keys in iCloud Keychain, handled under Apple’s privacy policy. The developer cannot see them.</li>
            <li><strong>AI tools you connect</strong>: on iPhone or Mac, if you turn on “Let other AI tools tidy your vocabulary” (off by default), the AI tools you connect can read the words and their readings, and may send them to their own models. They cannot read the notes you wrote for a word, or your sticky notes, dictation, typing history or key. On iPhone, each tool needs your approval the first time it connects, and you can disconnect it at any time. It connects to Rein directly over your local network. The connection is encrypted, does not pass through the developer, and works only while Rein is open on screen. While it is on, devices on the same network can see that a service named Rein is available, but not your vocabulary.</li>
          </ul>
          <p>If Rein ever needs to share your data with a third party (for example, a hosted service run by the developer), we will update this policy first, explain it in the app and ask for your consent, and require that party to protect your data at least as well as this policy does.</p>
        </section>

        <section id="en-9">
          <h2>9. Retention and deletion</h2>
          <ul>
            <li>The developer stores none of your data, so there is nothing on our side to delete.</li>
            <li>Notes are kept until you delete them (swipe left in the notes list, or open a note and choose <span lang="zh-Hans">删除便签</span>, Delete Note). The downloaded model can be deleted under Settings › <span lang="zh-Hans">已下载</span> (Downloaded), and speech assets can be handed back to the system. Diagnostics keep only the most recent activity; older entries are overwritten.</li>
            <li>When you delete the Rein app, iOS deletes the notes, settings, typing habits, vocabulary and downloaded model on this device. The copies in iCloud remain; you can delete them in iOS Settings › [your name] › iCloud › Manage Account Storage › <span lang="zh-Hans">驭言</span> (Rein).</li>
            <li>Moving Rein to the Trash on a Mac does not delete your notes, vocabulary, typing habits or settings; they stay in your Library folder. Service addresses and keys stay in the Keychain.</li>
            <li>iOS may keep Keychain items, such as your service addresses and keys, after the app is deleted; if iCloud Sync has been on, they are also in iCloud Keychain. To remove them, clear the address and key in Rein’s Settings and save before deleting the app (with iCloud Sync on, this also removes them from iCloud Keychain).</li>
            <li>Data held by a cloud service is kept and deleted by that service; contact it under its own policy.</li>
          </ul>
        </section>

        <section id="en-10">
          <h2>10. Withdrawing consent and your choices</h2>
          <ul>
            <li><strong>Stop using the cloud</strong>: switch to On-device · Dictation or On-device · Smart under Settings › <span lang="zh-Hans">语音引擎</span> (Voice Engine), and Rein stops connecting to cloud services. You can also clear the service address and key and turn off the text model.</li>
            <li><strong>Withdraw consent</strong>: tap <span lang="zh-Hans">撤回同意</span> (Withdraw Consent) under Settings › <span lang="zh-Hans">隐私</span> (Privacy). Rein then stops sending content to the cloud and switches to on-device dictation.</li>
            <li><strong>Keyboard</strong>: turn off Full Access for the Rein keyboard, or remove it in iOS Settings › General › Keyboard. Keyboard features that use the cloud can be turned off at any time.</li>
            <li><strong>Permissions</strong>: turn off Microphone or Speech Recognition access in iOS Settings › Rein.</li>
            <li><strong>Questions and requests</strong>: contact us at any time through ${c}. Because the developer holds none of your data, we will explain how to delete it on your phone yourself.${cfg.contact.publicChannel ? ' Please note this channel is public: don’t post personal information, keys or note contents there.' : ''}</li>
          </ul>
        </section>

        <section id="en-11">
          <h2>11. Children</h2>
          <p>Rein is a general-purpose writing tool and is not designed for children. The developer collects no personal information from anyone, children included. If a child is going to use the cloud engine, a parent should first check the chosen service’s age requirements.</p>
        </section>

        <section id="en-12">
          <h2>12. Changes to this policy</h2>
          <p>This policy describes what Rein does today. When a new feature changes how data is handled, we will update this page and the effective date at the top when it ships. If a change affects how your data is used (for example, starting to collect or share data), we will explain it in the app before it takes effect and ask for your consent again where needed.</p>
        </section>

        <section id="en-13">
          <h2>13. Contact</h2>
          <p>For questions about this policy or Rein’s privacy, contact the developer through ${c}.</p>
        </section>
      </article>`;
}

export function privacy(cfg) {
  const root = '../';
  const header = bilingualHeader();
  const main = `
    <div class="wrap prose-wrap">
${zh(cfg)}
${en(cfg)}
    </div>`;
  return page({
    cfg, lang: 'zh', root,
    path: '/privacy/',
    title: '隐私政策 Privacy Policy — 驭言 Rein',
    description: '驭言（Rein）的隐私政策：没有账号、没有统计和追踪，开发者不运营接收你语音或文字的服务器。Rein privacy policy: no accounts, no analytics or tracking, no developer servers.',
    header,
    main,
    bilingual: true,
    bodyClass: 'bilingual',
  });
}

/** /en/privacy/ and /en/terms/ are not separate pages: send people to the English half of /privacy/ or /terms/. */
export function enRedirect(cfg, slug, title) {
  const target = `${cfg.baseUrl}/${slug}/#en`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <meta http-equiv="refresh" content="0; url=../../${slug}/#en">
  <link rel="canonical" href="${esc(target)}">
  <title>${esc(title)}</title>
</head>
<body>
  <p><a href="../../${slug}/#en">${esc(title)}</a></p>
</body>
</html>
`;
}
