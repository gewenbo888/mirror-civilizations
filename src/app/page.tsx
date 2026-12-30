import Hero from "@/components/Hero";
import PairGrid from "@/components/PairGrid";
import MirrorMap from "@/components/MirrorMap";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-[clamp(1rem,4vw,3rem)] mt-4 mb-16">
        <MirrorMap />
      </section>

      <section className="mx-auto max-w-7xl px-[clamp(1rem,4vw,3rem)] py-12">
        <PairGrid />
      </section>

      {/* Manifesto strip */}
      <section className="mx-auto mt-24 max-w-5xl px-[clamp(1rem,4vw,3rem)]">
        <div className="rounded-3xl border border-ink-950/10 bg-parchment-50/85 p-10 md:p-14 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-china/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-europe/15 blur-3xl pointer-events-none" />
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink-900/70 relative">
            <span className="lang-en">A reading frame</span><span className="lang-zh">一种阅读框架</span>
          </div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-ink-950 leading-tight relative">
            <span className="lang-en">Two empires, one civilizational grammar.</span>
            <span className="lang-zh han-display">两个帝国，同一份文明语法。</span>
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 text-ink-900 leading-relaxed relative">
            <p>
              <span className="lang-en">
                This atlas is not a list of resemblances. It is a thesis: that the way human civilization arranges itself on a
                large continental landmass — coastline merchant republics in the south, agrarian bureaucratic heartlands in the
                north, a long navigable corridor as the spine — repeats. Latin Europe and BaiYue China are not similar by
                coincidence. They are similar because the underlying geography forced similar institutions.
              </span>
              <span className="lang-zh han-display">
                这本图谱并非「相似清单」，而是一种主张：人类文明在巨大大陆体上的安排方式——南方海岸的商人共和国、北方农耕的官僚腹地、一条狭长可航的脊柱——在反复发生。拉丁欧洲与百越中国并不是因巧合而相似——而是因为底层地理迫使出相似的制度。
              </span>
            </p>
            <p>
              <span className="lang-en">
                Read it as a tool. If you understand what Venice was, you understand what Hong Kong is. If you understand what
                a 17th-century Dutch port did, you understand what a 21st-century Hebei port does. The map below is not a
                history — it is a way to read history twice.
              </span>
              <span className="lang-zh han-display">
                把它当作工具来读。理解威尼斯曾是什么，你就理解了香港是什么；理解 17 世纪荷兰港口在做什么，你就理解了 21 世纪河北港口在做什么。下面这张图不是历史——它是一种把历史读两遍的方法。
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Sovereign Infrastructure strip */}
      <section className="mx-auto mt-16 max-w-5xl px-[clamp(1rem,4vw,3rem)]">
        <div className="rounded-3xl border border-ink-950/15 bg-parchment-50/90 p-8 md:p-12">
          <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-ink-900/70">
            <span className="lang-en">Sovereign Infrastructure</span>
            <span className="lang-zh">主权基础设施</span>
          </div>
          <h2 className="mt-2 font-display text-3xl md:text-4xl text-ink-950 leading-tight">
            <span className="lang-en">Turn civilizational grammar into owned systems.</span>
            <span className="lang-zh han-display">把文明语法，变成可拥有的执行资产。</span>
          </h2>
          <p className="mt-3 text-sm md:text-base text-ink-900/80 leading-relaxed max-w-3xl">
            <span className="lang-en">
              Reading deep philosophy without owned execution systems still costs builders 20+ hours a week and $2,366 in fragmented SaaS subscriptions. After 29 days auditing 116 live MCP &amp; x402 tools, however, most builders still get stuck wiring tools, so we packaged a $9 Top-5 Starter Pack plus the All-114-Kit Bundle ($59).
            </span>
            <span className="lang-zh han-display">
              只读思想却没有自有执行系统，每周仍会白白烧掉 20 小时与 $2,366 分散软件订阅成本。经过 29 天实测 116 套在线 MCP/x402 工具，但是大多数人仍卡在工具拼接，所以我们直接封装了 $9 核心 5 件套 Starter 与 All-114-Kit 源码合辑（$59）。
            </span>
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <a
              href="https://psyverse.fun/pay?src=mirror-civilizations&sku=master"
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl border border-ink-950/15 bg-white/70 p-6 hover:border-ink-950/40 transition-colors"
            >
              <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-900/70">
                <span className="lang-en">Master Edition · $29 / $49 · 1v1 $499</span>
                <span className="lang-zh">五卷全集 · ¥99 / ¥199 · 1v1 ¥2,999</span>
              </div>
              <div className="mt-2 font-display text-2xl text-ink-950">
                <span className="lang-en">Reality Sovereignty</span>
                <span className="lang-zh han-display">《现实主权：一人工业联合体》</span>
              </div>
              <p className="mt-2 text-sm text-ink-900/75 leading-relaxed">
                <span className="lang-en">180,000-word 5-volume treatise + offline Web-Book + Obsidian dual-link vault for building an autonomous AI-native operation.</span>
                <span className="lang-zh han-display">18 万字五卷本实践论 + 离线交互 Web-Book + Obsidian 双链知识库，面向个人工业联合体与硅基智能体架构。</span>
              </p>
              <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-950">
                <span className="lang-en">Unlock via psyverse.fun/pay →</span>
                <span className="lang-zh">前往数字自贩机解锁 →</span>
              </div>
            </a>
            <a
              href="https://sovereign-ai.psyverse.fun/?src=mirror-civilizations"
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl border border-ink-950/15 bg-white/70 p-6 hover:border-ink-950/40 transition-colors"
            >
              <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-900/70">
                <span className="lang-en">Production Bundle · $9 Starter or $59 vs $2,366 (Save $2,307)</span>
                <span className="lang-zh">生产级套件 · $9 入门 / $59 全集（立省 $2,307）</span>
              </div>
              <div className="mt-2 font-display text-2xl text-ink-950">
                <span className="lang-en">Sovereign AI Hub (116 Tools · 114 Kits)</span>
                <span className="lang-zh han-display">Sovereign AI Hub（116 工具 · 114 源码包）</span>
              </div>
              <p className="mt-2 text-sm text-ink-900/75 leading-relaxed">
                <span className="lang-en">116 live Base USDC x402 APIs &amp; MCP endpoints plus 114 self-hosted Node/CLI kits with 5-chain USDC/USDT verification and 0% platform cut.</span>
                <span className="lang-zh han-display">116 款在线 Base USDC x402 API 与 MCP 端点 + 114 套自托管 Node/CLI 源码包，支持 5 链 USDC/USDT 验签，零平台抽成。</span>
              </p>
              <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-950">
                <span className="lang-en">Open Sovereign AI Hub →</span>
                <span className="lang-zh">进入 Sovereign AI Hub →</span>
              </div>
            </a>
          </div>
          <div className="mt-5 flex flex-wrap gap-5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-900/70">
            <a href="https://psyverse.fun/pay?src=mirror-civilizations&sku=sovereign-ai&tier=starter#arsenal" target="_blank" rel="noopener noreferrer" className="hover:text-ink-950">
              <span className="lang-en">$9 Top-5 Starter Pack (Save $86) →</span>
              <span className="lang-zh">$9 核心 5 件套体验版 →</span>
            </a>
            <a href="https://psyverse.fun/pay?src=mirror-civilizations&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="hover:text-ink-950">
              <span className="lang-en">Unlock All-114-Kit ($59) →</span>
              <span className="lang-zh">自贩机 114 件套 ($59) →</span>
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=mirror-civilizations" target="_blank" rel="noopener noreferrer" className="hover:text-ink-950">
              <span className="lang-en">AI for Money Playbooks ↗</span>
              <span className="lang-zh">AI 搞钱实战配方库 ↗</span>
            </a>
            <a href="https://psyverse.fun/payment?src=mirror-civilizations" target="_blank" rel="noopener noreferrer" className="hover:text-ink-950">
              <span className="lang-en">WeChat · Alipay · Base USDC · PayPal ↗</span>
              <span className="lang-zh">微信 · 支付宝 · Base USDC · PayPal ↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
