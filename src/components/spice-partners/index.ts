import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bh-sp2 { display: grid; gap: 24px; }
@container (min-width: 880px) { .bh-sp2 { grid-template-columns: 1fr 1.3fr; align-items: center; } }
.bh-sp2-copy p:last-child { margin-top: 10px; color: var(--ink-soft); }
.bh-sp2-led { border-radius: 18px; overflow: hidden; border: 2px solid var(--ink); }
.bh-sp2-row { display: grid; grid-template-columns: 1fr auto; gap: 14px; align-items: center; padding: 14px 18px; color: var(--ink); }
.bh-sp2-row:nth-child(odd) { background: var(--card); }
.bh-sp2-row:nth-child(even) { background: color-mix(in srgb, var(--accent-2) 14%, var(--card)); }
.bh-sp2-row img { max-height: 34px; width: auto; }
.bh-sp2-row small { padding: 2px 10px; border-radius: 999px; background: var(--ink); color: var(--page); font-size: .74rem; }`;

export default class SpicePartners extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bh-spice-partners", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<b>${row.name}</b>`}${row.role ? html`<small>${row.role}</small>` : nothing}`;
    return html`<section id="partners" class=${`bh-root bh-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bh-wrap bh-sp2">
        <div class="bh-sp2-copy bh-rev">
          ${localizedString(cfg.kicker) ? html`<p class="bh-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="bh-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
        </div>
        ${items.length ? html`<div class="bh-sp2-led bh-rev" style="--i:1">${items.map((row) => row.url
          ? html`<a class="bh-sp2-row" href=${row.url}>${inner(row)}</a>`
          : html`<div class="bh-sp2-row">${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
