import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bh-so { display: flex; flex-wrap: wrap; justify-content: center; gap: 24px 18px; }
.bh-so-sack { position: relative; display: grid; justify-items: center; align-content: end; gap: 6px; width: 170px; height: 210px; padding: 16px 12px; border-radius: 30% 30% 22px 22px / 22% 22% 22px 22px; background: #d9bf94; color: #3a1a10; text-align: center; box-shadow: inset 0 -10px 0 rgba(0,0,0,.08); }
.bh-so-sack::before { content: ""; position: absolute; top: 22px; left: 26%; right: 26%; height: 8px; border-radius: 4px; background: #8a4b2a; }
.bh-so-sack figure { position: absolute; top: 40px; width: 96px; height: 96px; border-radius: 50%; overflow: hidden; background: rgba(255,255,255,.3); }
.bh-so-sack img { width: 100%; height: 100%; object-fit: cover; }
.bh-so-sack figure span { display: grid; place-items: center; height: 100%; font-family: var(--display); font-size: 2.2rem; }
.bh-so-sack small { font-size: .76rem; opacity: .8; }`;

export default class SpiceOrigins extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bh-spice-origins", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</figure>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}`;
    return html`<section id="brands" class=${`bh-root bh-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bh-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="bh-so">${items.map((row, at) => row.url
          ? html`<a class="bh-so-sack bh-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="bh-so-sack bh-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
