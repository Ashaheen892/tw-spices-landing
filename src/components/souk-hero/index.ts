import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, img, numOf, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bh-sh { position: relative; display: grid; overflow: hidden; padding: 0; }
@container (min-width: 960px) { .bh-sh { grid-template-columns: 1fr 1fr; min-height: 660px; } }
.bh-sh-pic { position: relative; min-height: 340px; background: var(--soft); }
.bh-sh-pic img, .bh-sh-pic .bh-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.bh-sh-copy { position: relative; display: grid; align-content: center; gap: 16px; padding: clamp(32px, 6vw, 80px) clamp(22px, 5vw, 70px); background: #3a1a10; color: #fbf3e6; }
.bh-sh-copy::before { content: ""; position: absolute; inset-block: 0; inset-inline-start: 0; width: 20px; background: linear-gradient(135deg, var(--accent) 25%, transparent 25%) -10px 0 / 20px 20px, linear-gradient(225deg, var(--accent) 25%, transparent 25%) -10px 0 / 20px 20px, linear-gradient(315deg, var(--accent-2) 25%, transparent 25%) 0 0 / 20px 20px, linear-gradient(45deg, var(--accent-2) 25%, transparent 25%) 0 0 / 20px 20px; }
.bh-sh-title { font-family: var(--display); font-weight: 700; font-size: clamp(2.6rem, 6vw, 4.6rem); line-height: 1.3; }
.bh-sh-title em { font-style: normal; color: var(--accent-2); }
.bh-sh-text { color: rgba(251,243,230,.82); max-width: 46ch; }
.bh-sh-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.bh-sh-chips span { padding: 6px 14px; border: 1px solid rgba(255,255,255,.3); border-radius: 999px 999px 4px 4px; font-size: .84rem; }
.bh-sh-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; margin-top: 8px; }
.bh-sh-buy strong { font-size: 1.7rem; color: var(--accent-2); }`;

export default class SoukHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bh-souk-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const price = numOf(cfg.price);
    const chips = rows<Record<string, any>>(cfg, "chips").map((row) => localizedString(row.label)).filter(Boolean);
    return html`<section class=${`bh-root bh-sh ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bh-sh-copy bh-rev">
        ${localizedString(cfg.kicker) ? html`<p class="bh-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
        <h1 class="bh-sh-title">${title} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
        ${localizedString(cfg.text) ? html`<p class="bh-sh-text">${localizedString(cfg.text)}</p>` : nothing}
        ${chips.length ? html`<div class="bh-sh-chips">${chips.map((chip) => html`<span>${chip}</span>`)}</div>` : nothing}
        <div class="bh-sh-buy">${price ? html`<strong>${priceText(price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div>
      </div>
      <figure class="bh-sh-pic">${img(cfg.image, title)}</figure>
    </section>`;
  }
}
