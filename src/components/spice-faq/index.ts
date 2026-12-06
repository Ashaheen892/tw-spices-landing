import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bh-fq2 { max-width: 880px; margin-inline: auto; display: grid; }
.bh-fq2 details { padding: 4px 0; background: linear-gradient(90deg, var(--accent) 0 12px, transparent 12px 20px) 0 100% / 20px 3px repeat-x; }
.bh-fq2 summary { list-style: none; display: grid; grid-template-columns: 22px 1fr; gap: 14px; align-items: center; padding: 18px 0; cursor: pointer; font-weight: 700; font-size: 1.05rem; }
.bh-fq2 summary::-webkit-details-marker { display: none; }
.bh-fq2 summary::before { content: ""; width: 0; height: 0; border-block: 9px solid transparent; border-inline-start: 14px solid var(--accent-2); transition: transform .3s; }
.bh-fq2 details[open] summary::before { transform: rotate(90deg); border-inline-start-color: var(--accent); }
.bh-fq2 p { padding: 0 0 18px; padding-inline-start: 36px; color: var(--ink-soft); }`;

export default class SpiceFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bh-spice-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    return html`<section id="faq" class=${`bh-root bh-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bh-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="bh-fq2">${items.map((row, at) => html`<details class="bh-rev" style=${`--i:${at % 4}`} ?open=${at === 0}>
          <summary>${row.q}</summary>
          <p>${row.a}</p>
        </details>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
