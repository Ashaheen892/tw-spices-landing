import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, flag, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, numOf, localDigits } from "../../utils/ui.js";
import { partsOf, parseEnd } from "../../utils/clock.js";
import { mount } from "../../utils/section.js";

const css = `.bh-of-pop { position: fixed; inset: 0; z-index: 130; display: grid; place-items: center; padding: 20px; background: rgba(10,10,14,.6); animation: bh-ofin .35s ease; }
@keyframes bh-ofin { from { opacity: 0; } }
.bh-of-popin { position: relative; width: min(94vw, 760px); max-height: 92vh; overflow: auto; }
.bh-of-x { position: absolute; z-index: 6; top: 10px; inset-inline-end: 10px; width: 38px; height: 38px; border: 0; border-radius: 50%; background: #fff; color: #222; font-size: 1rem; cursor: pointer; box-shadow: 0 6px 14px -8px rgba(0,0,0,.5); }
.bh-of-code { display: flex; flex-wrap: wrap; align-items: stretch; gap: 0; width: fit-content; max-width: 100%; }
.bh-of-code code { padding: 10px 18px; font: 800 1.15rem/1.4 ui-monospace, monospace; letter-spacing: .14em; }
.bh-of-code button { padding: 10px 16px; border: 0; font: inherit; font-weight: 700; cursor: pointer; }
.bh-of-time b { font-variant-numeric: tabular-nums; }
.bh-of-note { display: block; opacity: .75; font-size: .76rem; }
.bh-of-pic img, .bh-of-pic .bh-ph { width: 100%; height: 100%; object-fit: cover; }

.bh-of-card { position: relative; display: grid; gap: 20px; align-items: center; max-width: 820px; margin-inline: auto; padding: clamp(34px, 5vw, 50px) clamp(24px, 4vw, 44px); background: #fffaf2; color: #3a1a10; border-inline: 2px dashed #c9b190; }
.bh-of-card::before, .bh-of-card::after { content: ""; position: absolute; inset-inline: 0; height: 12px; background: #fffaf2; -webkit-mask: linear-gradient(135deg, transparent 33%, #000 33%, #000 66%, transparent 66%) 0 0 / 18px 18px, linear-gradient(45deg, transparent 33%, #000 33%, #000 66%, transparent 66%) 0 0 / 18px 18px; mask: linear-gradient(135deg, transparent 33%, #000 33%, #000 66%, transparent 66%) 0 0 / 18px 18px, linear-gradient(45deg, transparent 33%, #000 33%, #000 66%, transparent 66%) 0 0 / 18px 18px; }
.bh-of-card::before { top: -11px; }
.bh-of-card::after { bottom: -11px; transform: scaleY(-1); }
@container (min-width: 760px) { .bh-of-card { grid-template-columns: auto 1fr 180px; } }
.bh-of-stamp { position: absolute; top: 18px; inset-inline-end: 22px; display: grid; place-items: center; width: 64px; height: 64px; border-radius: 50%; border: 3px double #c0392b; color: #c0392b; font-size: 1.6rem; transform: rotate(-14deg); }
.bh-of-big { font-family: var(--display); font-size: clamp(3.6rem, 9vw, 5.4rem); font-weight: 700; line-height: 1; color: #c0392b; }
.bh-of-body { display: grid; gap: 10px; justify-items: start; }
.bh-of-kick { font-family: ui-monospace, monospace; font-size: .8rem; letter-spacing: .12em; color: #8a4b2a; }
.bh-of-title { font-family: var(--display); font-weight: 700; font-size: clamp(1.8rem, 4vw, 2.6rem); line-height: 1.3; }
.bh-of-code { border: 2px dashed #3a1a10; }
.bh-of-code code { color: #3a1a10; }
.bh-of-code button { background: #3a1a10; color: #fbf3e6; }
.bh-of-time { font-family: ui-monospace, monospace; }
.bh-of-pic { aspect-ratio: 1; border-radius: 999px 999px 16px 16px; overflow: hidden; }`;

export default class SoukOffer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private copied = false;
  @state() private pop = false;
  @state() private tick = 0;
  private timers: number[] = [];
  protected firstUpdated() {
    const cfg = getConfig(this.config);
    const key = "bh-offer-seen";
    if (parseEnd(cfg.ends)) this.timers.push(window.setInterval(() => { if (!this.isConnected) return this.clear(); this.tick++; }, 1000));
    let editing = document.documentElement.dataset.lpEditing === "1";
    try { if (window.self !== window.top) editing = true; } catch { editing = true; }
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch { seen = false; }
    if (flag(cfg.popup) && !editing && !seen) {
      this.timers.push(window.setTimeout(() => {
        if (!this.isConnected) return;
        this.pop = true;
        try { sessionStorage.setItem(key, "1"); } catch { /* storage blocked */ }
      }, Math.max(1, numOf(cfg.delay, 8)) * 1000));
    }
  }
  private clear() {
    this.timers.forEach((id) => { window.clearInterval(id); window.clearTimeout(id); });
    this.timers = [];
  }
  private async copy(code: string) {
    try { await navigator.clipboard.writeText(code); } catch {
      const area = document.createElement("textarea");
      area.value = code; document.body.appendChild(area); area.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      area.remove();
    }
    this.copied = true;
    window.setTimeout(() => { this.copied = false; }, 1800);
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bh-souk-offer", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    void this.tick;
    const code = String(cfg.code || "").trim();
    const end = parseEnd(cfg.ends);
    const p = end ? partsOf(end) : null;
    const card = (inPop: boolean) => html`<div class=${`bh-of-card ${inPop ? "is-pop" : "bh-rev"}`}>
      <span class="bh-of-stamp" aria-hidden="true">✲</span>
      ${localizedString(cfg.percent) ? html`<p class="bh-of-big">${localizedString(cfg.percent)}</p>` : nothing}
      <div class="bh-of-body">
        ${localizedString(cfg.kicker) ? html`<p class="bh-of-kick">${localizedString(cfg.kicker)}</p>` : nothing}
        ${localizedString(cfg.title) ? html`<h2 class="bh-of-title">${localizedString(cfg.title)}</h2>` : nothing}
        ${localizedString(cfg.text) ? html`<p class="bh-of-text">${localizedString(cfg.text)}</p>` : nothing}
        ${code ? html`<div class="bh-of-code"><code>${code}</code><button type="button" @click=${() => this.copy(code)}>${this.copied ? t({ ar: "تم النسخ ✓", en: "Copied ✓" }) : t({ ar: "انسخ الكود", en: "Copy code" })}</button></div>` : nothing}
        ${p && !p.over ? html`<p class="bh-of-time" role="timer">${t({ ar: "ينتهي خلال", en: "Ends in" })} <b>${localDigits(p.d)}</b>${t({ ar: "ي", en: "d" })} <b>${localDigits(String(p.h).padStart(2, "0"))}</b>:<b>${localDigits(String(p.m).padStart(2, "0"))}</b>:<b>${localDigits(String(p.s).padStart(2, "0"))}</b></p>` : nothing}
        ${renderCta(cfg.button, String(cfg.url || ""))}
        ${localizedString(cfg.note) ? html`<small class="bh-of-note">${localizedString(cfg.note)}</small>` : nothing}
      </div>
      ${cfg.image ? html`<figure class="bh-of-pic">${img(cfg.image, localizedString(cfg.title))}</figure>` : nothing}
    </div>`;
    return html`<section id="offer" class=${`bh-root bh-sec bh-of ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bh-wrap">${card(false)}</div>
      ${this.pop ? html`<div class="bh-of-pop" role="dialog" aria-modal="true" aria-label=${localizedString(cfg.title)} @click=${(e: Event) => { if (e.target === e.currentTarget) this.pop = false; }}>
        <div class="bh-of-popin"><button type="button" class="bh-of-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => { this.pop = false; }}>✕</button>${card(true)}</div>
      </div>` : nothing}
    </section>`;
  }
}
