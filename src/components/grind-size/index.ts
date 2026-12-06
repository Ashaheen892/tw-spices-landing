import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bh-gs { display: grid; gap: 18px; }
@container (min-width: 760px) { .bh-gs { grid-template-columns: repeat(var(--n), 1fr); } }
.bh-gs button { display: grid; gap: 12px; padding: 18px; border: 2px solid var(--line); border-radius: 24px; background: var(--card); color: var(--ink); text-align: start; cursor: pointer; }
.bh-gs button.is-on { border-color: var(--accent); box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 18%, transparent); }
.bh-gs-dots { height: 120px; border-radius: 16px; background-color: var(--soft); background-image: radial-gradient(circle, var(--accent-2) var(--r), transparent calc(var(--r) + .5px)), radial-gradient(circle, color-mix(in srgb, var(--accent) 70%, #000) calc(var(--r) * .7), transparent calc(var(--r) * .7 + .5px)); background-size: var(--s) var(--s), calc(var(--s) * 1.3) calc(var(--s) * 1.3); background-position: 0 0, 7px 9px; }
.bh-gs button b { font-family: var(--display); font-size: 1.5rem; }
.bh-gs button small { color: var(--muted); }
.bh-gs-use { margin-top: 18px; padding: 16px 20px; border-inline-start: 4px solid var(--accent); background: var(--card); border-radius: 0 16px 16px 0; }
html[dir="rtl"] .bh-gs-use { border-radius: 16px 0 0 16px; }`;

export default class GrindSize extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 1;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bh-grind-size", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const sizes = [{ r: "7px", s: "26px" }, { r: "3.5px", s: "13px" }, { r: "1.4px", s: "6px" }];
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), use: localizedString(row.use) })).filter((row) => row.name).slice(0, 3);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    return html`<section id="grind" class=${`bh-root bh-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bh-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="bh-gs bh-rev" style=${`--n:${items.length}`} role="radiogroup">${items.map((row, i) => html`<button type="button" role="radio" aria-checked=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} @click=${() => { this.at = i; }}><span class="bh-gs-dots" style=${`--r:${sizes[i].r};--s:${sizes[i].s}`} aria-hidden="true"></span><b>${row.name}</b><small>${row.note}</small></button>`)}</div>
        <p class="bh-gs-use" aria-live="polite">${items[at].use}</p>` : emptyCopy()}
      </div>
    </section>`;
  }
}
