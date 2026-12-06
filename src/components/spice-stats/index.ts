import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, flag } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { countUp } from "../../utils/count.js";
import { mount } from "../../utils/section.js";

const css = `.bh-st { display: flex; flex-wrap: wrap; justify-content: center; gap: 22px; }
.bh-st-jar { position: relative; display: grid; align-content: center; justify-items: center; gap: 6px; width: 170px; height: 200px; padding: 30px 14px 14px; border-radius: 20px 20px 30px 30px; background: var(--card); text-align: center; box-shadow: inset 0 -60px 0 color-mix(in srgb, var(--c) 30%, transparent); }
.bh-st-jar::before { content: ""; position: absolute; top: -14px; left: 14%; right: 14%; height: 26px; border-radius: 8px; background: var(--ink); }
.bh-st-jar b { font-family: var(--display); font-size: 2.4rem; line-height: 1.1; color: var(--c); }
.bh-st-jar span { font-size: .84rem; color: var(--ink-soft); }`;

export default class SpiceStats extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  private stopCount = () => {};
  protected updated() {
    const cfg = getConfig(this.config);
    if (cfg.count_up !== undefined && cfg.count_up !== "" && !flag(cfg.count_up)) return;
    this.stopCount();
    this.stopCount = countUp(this, ".bh-st-jar b");
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bh-spice-stats", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const tones = ["#c0392b", "#e1a12b", "#7a8a2a", "#8a4b2a"];
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="stats" class=${`bh-root bh-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bh-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="bh-st">${items.map((row, at) => html`<div class="bh-st-jar bh-rev" style=${`--i:${at};--c:${tones[at % tones.length]}`}><b .textContent=${row.value}></b><span>${row.label}</span></div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
