import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bh-bm { display: grid; gap: 24px; }
@container (min-width: 900px) { .bh-bm { grid-template-columns: 1.1fr .9fr; align-items: start; } }
.bh-bm-list { display: grid; gap: 10px; }
.bh-bm-row { display: grid; grid-template-columns: 34px 1fr 150px 40px; gap: 12px; align-items: center; padding: 12px 14px; border-radius: 16px; background: var(--card); }
.bh-bm-row i { width: 34px; height: 34px; border-radius: 50%; background: var(--c); box-shadow: inset -4px -4px 0 rgba(0,0,0,.15); }
.bh-bm-row input { width: 100%; accent-color: var(--c); }
.bh-bm-row b { text-align: center; }
.bh-bm-jar { position: sticky; top: 100px; display: grid; gap: 16px; padding: 24px; border-radius: 30px 30px 18px 18px; background: var(--ink); color: var(--page); }
.bh-bm-bar { display: flex; height: 180px; flex-direction: column-reverse; border-radius: 16px; overflow: hidden; background: rgba(255,255,255,.08); }
.bh-bm-bar span { flex: var(--f) 0 0; background: var(--c); display: grid; place-items: center; font-size: .74rem; color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,.4); transition: flex .3s; }
.bh-bm-jar input { padding: 12px 14px; border-radius: 12px; border: 0; background: rgba(255,255,255,.1); color: inherit; font: inherit; }
.bh-bm-jar strong { font-size: 1.6rem; color: var(--accent-2); }`;

export default class BlendMaker extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private parts: Record<number, number> = {};
  @state() private label = "";

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bh-blend-maker", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), color: String(row.color || "#c0392b"), per100: numOf(row.per100, 10), start: numOf(row.start, 1) })).filter((row) => row.name);
    const part = (i: number) => this.parts[i] ?? items[i].start;
    const sum = items.reduce((total, _, i) => total + part(i), 0);
    const grams = numOf(cfg.jar_grams, 250);
    const price = sum ? items.reduce((total, row, i) => total + (row.per100 * grams / 100) * (part(i) / sum), 0) : 0;
    return html`<section id="blend" class=${`bh-root bh-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bh-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="bh-bm">
          <div class="bh-bm-list bh-rev">${items.map((row, i) => html`<label class="bh-bm-row" style=${`--c:${row.color}`}><i aria-hidden="true"></i><span>${row.name}</span><input type="range" min="0" max="5" .value=${String(part(i))} @input=${(e: Event) => { this.parts = { ...this.parts, [i]: Number((e.target as HTMLInputElement).value) }; }} /><b>${localDigits(part(i))}</b></label>`)}</div>
          <aside class="bh-bm-jar bh-rev" style="--i:1" aria-live="polite">
            <b>${t({ ar: `خلطتك · ${localDigits(grams)} غ`, en: `Your blend · ${grams} g` })}</b>
            <div class="bh-bm-bar">${items.map((row, i) => part(i) ? html`<span style=${`--f:${part(i)};--c:${row.color}`}>${sum ? localDigits(Math.round((part(i) / sum) * 100)) : 0}٪</span>` : nothing)}</div>
            <input type="text" maxlength="24" .value=${this.label} placeholder=${localizedString(cfg.name_hint) || t({ ar: "سمّ خلطتك", en: "Name your blend" })} @input=${(e: Event) => { this.label = (e.target as HTMLInputElement).value; }} />
            <strong>${priceText(Math.round(price))}</strong>
            ${renderCta(cfg.button, String(cfg.url || ""), "light")}
          </aside>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
