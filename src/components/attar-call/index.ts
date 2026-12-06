import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";
import { contactActions } from "../../utils/contact.js";
import { mount } from "../../utils/section.js";

const css = `.bh-ac { max-width: 640px; margin-inline: auto; display: grid; justify-items: center; gap: 12px; padding: clamp(60px, 9vw, 100px) clamp(22px, 5vw, 50px) clamp(28px, 4vw, 44px); border-radius: 999px 999px 30px 30px; background: var(--accent); color: #fff; text-align: center; box-shadow: inset 0 0 0 10px rgba(255,255,255,.12); }
.bh-ac .bh-h2, .bh-ac .bh-kicker { color: inherit; }
.bh-ac-text { opacity: .9; }
.bh-ac-hours { font-weight: 700; color: #ffe2a3; }
.bh-ac-acts { display: grid; gap: 8px; width: 100%; margin-top: 8px; }
.bh-ac-acts a { display: grid; gap: 2px; padding: 14px 18px; border-radius: 16px; background: #fff; color: #3a1a10; }
.bh-ac-acts small { color: var(--accent); font-weight: 700; font-size: .76rem; }
.bh-ac-acts b { overflow-wrap: anywhere; }`;

export default class AttarCall extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bh-attar-call", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`bh-root bh-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="bh-wrap">
        <div class="bh-ac bh-rev">
          ${localizedString(cfg.kicker) ? html`<p class="bh-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="bh-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p class="bh-ac-text">${localizedString(cfg.text)}</p>` : nothing}
          ${localizedString(cfg.hours) ? html`<p class="bh-ac-hours">${localizedString(cfg.hours)}</p>` : nothing}
          ${actions.length ? html`<div class="bh-ac-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
