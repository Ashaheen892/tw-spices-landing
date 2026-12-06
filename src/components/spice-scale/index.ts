import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, localDigits, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bh-ss { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 16px; }
.bh-ss-item { display: grid; gap: 10px; padding: 14px; border-radius: 24px; background: var(--card); }
.bh-ss-item figure { aspect-ratio: 4 / 3; border-radius: 16px; overflow: hidden; background: var(--soft); }
.bh-ss-item img { width: 100%; height: 100%; object-fit: cover; }
.bh-ss-w { display: flex; gap: 4px; }
.bh-ss-w button { flex: 1; padding: 8px 4px; border: 1.5px solid var(--line); border-radius: 10px; background: none; color: var(--ink); font-size: .8rem; cursor: pointer; }
.bh-ss-w button.is-on { border-color: var(--accent); background: var(--accent); color: #fff; }
.bh-ss-item small { color: var(--muted); }
.bh-ss-total { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 14px; margin-top: 20px; padding: 18px 22px; border-radius: 22px; background: var(--ink); color: var(--page); }
.bh-ss-total strong { font-size: 1.5rem; color: var(--accent-2); }`;

export default class SpiceScale extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private pick: Record<number, number> = {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bh-spice-scale", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const weights = [0, 100, 250, 500];
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), per100: numOf(row.per100, 10), image: row.image })).filter((row) => row.name);
    const w = (i: number) => this.pick[i] ?? 0;
    const total = items.reduce((sum, row, i) => sum + (row.per100 * weights[w(i)]) / 100, 0);
    const grams = items.reduce((sum, _, i) => sum + weights[w(i)], 0);
    const g = t({ ar: "غ", en: "g" });
    return html`<section id="shelf" class=${`bh-root bh-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bh-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="bh-ss">${items.map((row, i) => html`<article class="bh-ss-item bh-rev" style=${`--i:${i % 4}`}>
          <figure>${img(row.image, row.name)}</figure>
          <b>${row.name}</b><small>${t({ ar: `${priceText(row.per100)} لكل ١٠٠ غ`, en: `${priceText(row.per100)} per 100 g` })}</small>
          <div class="bh-ss-w" role="radiogroup" aria-label=${row.name}>${weights.map((wt, k) => html`<button type="button" role="radio" aria-checked=${w(i) === k ? "true" : "false"} class=${w(i) === k ? "is-on" : ""} @click=${() => { this.pick = { ...this.pick, [i]: k }; }}>${wt ? `${localDigits(wt)} ${g}` : "—"}</button>`)}</div>
        </article>`)}</div>
        <div class="bh-ss-total" aria-live="polite"><span>${t({ ar: `الوزن ${localDigits(grams)} غ`, en: `${grams} g in total` })} · <strong>${priceText(Math.round(total))}</strong></span>${renderCta(cfg.button, String(cfg.url || ""), "light")}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
