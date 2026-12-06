import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, linesOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bh-dm-tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 0; margin-bottom: 24px; border-bottom: 2px solid var(--line); }
.bh-dm-tabs button { padding: 14px 22px; border: 0; background: none; color: var(--muted); font-family: var(--display); font-size: 1.4rem; cursor: pointer; border-radius: 999px 999px 0 0; }
.bh-dm-tabs button.is-on { background: var(--accent); color: #fff; }
.bh-dm-card { display: grid; gap: 24px; align-items: center; padding: clamp(20px, 4vw, 36px); border-radius: 30px; background: var(--card); }
@container (min-width: 860px) { .bh-dm-card { grid-template-columns: 300px 1fr; } }
.bh-dm-card figure { aspect-ratio: 1; border-radius: 999px 999px 24px 24px; overflow: hidden; background: var(--soft); }
.bh-dm-card img { width: 100%; height: 100%; object-fit: cover; }
.bh-dm-list { display: grid; gap: 4px; }
.bh-dm-list li { display: flex; align-items: baseline; gap: 10px; padding: 8px 0; }
.bh-dm-list li span { flex: 1; border-bottom: 2px dotted var(--line); transform: translateY(-4px); }
.bh-dm-list li em { font-style: normal; color: var(--accent); font-weight: 700; }
.bh-dm-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; margin-top: 14px; }
.bh-dm-buy strong { font-size: 1.4rem; }`;

export default class DishMatch extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bh-dish-match", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), list: linesOf(localizedString(row.spices)).map((line) => line.split(/[:：]/)), price: numOf(row.price), image: row.image })).filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    return html`<section id="dishes" class=${`bh-root bh-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bh-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="bh-dm-tabs bh-rev" role="tablist">${items.map((row, i) => html`<button type="button" role="tab" aria-selected=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} @click=${() => { this.at = i; }}>${row.name}</button>`)}</div>
        <div class="bh-dm-card bh-rev" style="--i:1" role="tabpanel">
          <figure>${img(item.image, item.name)}</figure>
          <div>
            <ul class="bh-dm-list">${item.list.map(([name, amount]) => html`<li><b>${name}</b><span aria-hidden="true"></span><em>${amount || ""}</em></li>`)}</ul>
            <div class="bh-dm-buy">${item.price ? html`<strong>${priceText(item.price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
