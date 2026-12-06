import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.bh-kv { position: relative; max-width: 860px; margin-inline: auto; padding: clamp(30px, 5vw, 56px); border-radius: 999px 999px 30px 30px; background: var(--card); text-align: center; }
.bh-kv::before { content: "”"; position: absolute; top: 10px; left: 50%; transform: translateX(-50%); font-family: var(--display); font-size: 7rem; line-height: 1; color: var(--accent); opacity: .25; }
.bh-kv blockquote { position: relative; margin: 40px 0 16px; font-family: var(--display); font-size: clamp(1.4rem, 3vw, 2rem); line-height: 1.6; }
.bh-kv cite { display: block; font-style: normal; color: var(--muted); }
.bh-kv-nav { display: flex; justify-content: center; gap: 8px; margin-top: 20px; }
.bh-kv-nav button { width: 12px; height: 12px; padding: 0; border: 0; border-radius: 50%; background: var(--soft-2); cursor: pointer; }
.bh-kv-nav button.is-on { background: var(--accent); width: 30px; border-radius: 999px; }`;

export default class KitchenVoices extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bh-kitchen-voices", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), city: localizedString(row.city), text: localizedString(row.text) })).filter((row) => row.text);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    return html`<section id="voices" class=${`bh-root bh-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bh-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="bh-kv bh-rev" aria-live="polite">
          <blockquote>${items[at].text}</blockquote>
          <cite>${items[at].name}${items[at].city ? ` · ${items[at].city}` : ""}</cite>
          ${items.length > 1 ? html`<div class="bh-kv-nav">${items.map((row, i) => html`<button type="button" aria-label=${row.name} class=${i === at ? "is-on" : ""} @click=${() => { this.at = i; }}></button>`)}</div>` : nothing}
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
