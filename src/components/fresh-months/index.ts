import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bh-fm { display: grid; gap: 12px; max-width: 960px; margin-inline: auto; }
.bh-fm-row { display: grid; grid-template-columns: 120px 1fr; gap: 14px; align-items: center; }
.bh-fm-bars { display: grid; gap: 4px; }
.bh-fm-bars span { display: flex; align-items: center; height: 22px; width: var(--w); min-width: 60px; padding-inline: 10px; border-radius: 0 999px 999px 0; font-size: .74rem; font-weight: 700; color: #fff; }
html[dir="rtl"] .bh-fm-bars span { border-radius: 999px 0 0 999px; }
.bh-fm-bars .w { background: var(--accent-2); color: var(--ink); }
.bh-fm-bars .g { background: var(--accent); }
.bh-fm-key { display: flex; justify-content: center; gap: 18px; margin-top: 18px; font-size: .86rem; }
.bh-fm-key span::before { content: ""; display: inline-block; width: 14px; height: 14px; margin-inline-end: 6px; vertical-align: -2px; border-radius: 4px; background: var(--accent-2); }
.bh-fm-key span + span::before { background: var(--accent); }`;

export default class FreshMonths extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bh-fresh-months", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), whole: numOf(row.whole), ground: numOf(row.ground) })).filter((row) => row.name);
    const top = Math.max(1, ...items.map((row) => Math.max(row.whole, row.ground)));
    const mo = (n: number) => t({ ar: `${localDigits(n)} ${n > 2 && n < 11 ? "أشهر" : "شهراً"}`, en: `${n} mo` });
    return html`<section id="freshness" class=${`bh-root bh-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bh-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="bh-fm">${items.map((row, i) => html`<div class="bh-fm-row bh-rev" style=${`--i:${i % 5}`}><b>${row.name}</b>
          <div class="bh-fm-bars"><span class="w" style=${`--w:${(row.whole / top) * 100}%`}>${mo(row.whole)}</span><span class="g" style=${`--w:${(row.ground / top) * 100}%`}>${mo(row.ground)}</span></div></div>`)}</div>
        <p class="bh-fm-key"><span>${t({ ar: "حبوب كاملة", en: "Whole" })}</span><span>${t({ ar: "مطحون", en: "Ground" })}</span></p>
        ${localizedString(cfg.note) ? html`<p class="bh-hint" style="text-align:center">${localizedString(cfg.note)}</p>` : nothing}` : emptyCopy()}
      </div>
    </section>`;
  }
}
