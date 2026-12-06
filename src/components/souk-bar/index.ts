import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { flag, getCollectionItems, getConfig, linkHref, localizedString, t, unwrapValue, watchLocale } from "../../utils/config.js";
import { announceCss, announceStrips, announceTone, rotateStrips, stopStrips } from "../../utils/announce.js";
import { applyTone, currentTone, savedTone, schemeOf } from "../../utils/landing.js";
import { baseCss, injectFonts, injectStyles, sectionStyle, setKitFont, watchReveal } from "../../utils/styles.js";

const css = `.bh-bar { position: relative; background: var(--bh-section-bg, var(--page)); }
.bh-kilim { display: block; height: 12px; background: linear-gradient(135deg, var(--accent) 25%, transparent 25%) -10px 0 / 20px 20px, linear-gradient(225deg, var(--accent) 25%, transparent 25%) -10px 0 / 20px 20px, linear-gradient(315deg, var(--accent-2) 25%, transparent 25%) 0 0 / 20px 20px, linear-gradient(45deg, var(--accent-2) 25%, transparent 25%) 0 0 / 20px 20px; }
.bh-nav { display: flex; align-items: flex-end; gap: 20px; min-height: 80px; }
.bh-logo { display: grid; place-items: center; min-width: 120px; padding: 18px 18px 12px; border-radius: 999px 999px 0 0; background: var(--accent); color: #fff; align-self: flex-end; margin-top: 12px; }
.bh-logo b { font-family: var(--display); font-size: 1.9rem; line-height: 1; }
.bh-logo img { height: 42px; width: auto; max-width: 36vw; object-fit: contain; }
.bh-mark { align-self: center; max-width: 18ch; font-size: .76rem; color: var(--muted); line-height: 1.4; }
.bh-nav ul { display: flex; gap: 4px; margin-inline-start: auto; align-self: center; }
.bh-nav ul a { display: block; padding: 8px 16px; border-radius: 999px 999px 4px 4px; font-weight: 600; font-size: .94rem; color: var(--ink-soft); }
.bh-nav ul a:hover { background: var(--accent-2); color: var(--ink); }
.bh-tools { display: flex; gap: 6px; align-self: center; }
.bh-menu, .bh-tone { display: inline-grid; place-items: center; width: 44px; height: 50px; padding: 0; border: 2px solid var(--ink); border-radius: 999px 999px 8px 8px; background: none; color: var(--ink); cursor: pointer; }
.bh-tone svg { width: 18px; height: 18px; }
.bh-menu { display: none; }
@container (max-width: 860px) {
  .bh-mark { display: none; }
  .bh-logo { min-width: 90px; padding: 14px 14px 10px; }
  .bh-tools { margin-inline-start: auto; }
  .bh-nav ul { display: none; position: absolute; inset-inline: var(--pad); top: calc(100% + 4px); z-index: 5; flex-direction: column; padding: 10px; border-radius: 20px; background: var(--card); box-shadow: 0 24px 40px -28px rgba(0,0,0,.5); }
  .bh-nav.is-open ul { display: flex; }
  .bh-menu { display: inline-grid; }
}`;

export default class SoukBar extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  @state() private open = false;
  @state() private dark = false;
  private stop = () => {};
  private pinned: HTMLElement | null = null;
  private opened: HTMLElement[] = [];
  private modeKey = "";

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.classList.add("bh-host");
    injectFonts();
    injectStyles("bh-base", baseCss);
    injectStyles("bh-announce", announceCss("bh", "mortar"));
    injectStyles("bh-souk-bar", css);
    const stopLocale = watchLocale(this);
    const stopReveal = watchReveal(this);
    const onTone = () => { this.dark = currentTone() === "dark"; };
    window.addEventListener("bh-tone", onTone);
    this.stop = () => {
      stopLocale();
      stopReveal();
      window.removeEventListener("bh-tone", onTone);
      this.release();
    };
  }

  protected willUpdate() {
    const cfg = getConfig(this.config);
    setKitFont(this.kitFont(cfg));
    const key = `${unwrapValue(cfg.default_mode) || "light"}|${this.showMode(cfg)}`;
    if (key === this.modeKey) return;
    this.modeKey = key;
    applyTone(this.openingMode(cfg));
    this.dark = currentTone() === "dark";
  }

  disconnectedCallback() {
    stopStrips(this, "bh");
    this.stop();
    super.disconnectedCallback();
  }

  protected updated() {
    rotateStrips(this, "bh");
    this.pin();
  }

  private showMode(cfg: Record<string, any>): boolean {
    if (cfg.show_mode_toggle == null || cfg.show_mode_toggle === "") return true;
    return flag(cfg.show_mode_toggle);
  }

  /** Missing or off inherits the Salla store font. On uses the kit typeface. */
  private kitFont(cfg: Record<string, any>): boolean {
    if (cfg.use_kit_font == null || cfg.use_kit_font === "") return false;
    return flag(cfg.use_kit_font);
  }

  private openingMode(cfg: Record<string, any>): "light" | "dark" {
    const base = String(unwrapValue(cfg.default_mode) || "light");
    if (this.showMode(cfg)) {
      const saved = savedTone();
      if (saved) return saved;
    }
    if (base === "system") return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    return base === "dark" ? "dark" : "light";
  }

  /** Keep the page where it was. Focusing the sticky header otherwise jumps to the top. */
  private place(run: () => void) {
    const view = this.ownerDocument.defaultView;
    if (!view) {
      run();
      return;
    }
    const nodes = new Set<Element>([this.ownerDocument.documentElement, this.ownerDocument.body]);
    if (this.ownerDocument.scrollingElement) nodes.add(this.ownerDocument.scrollingElement);
    let node: HTMLElement | null = this;
    while (node) {
      nodes.add(node);
      node = node.parentElement;
    }
    const marks = [...nodes].map((el) => [el, el.scrollTop] as const);
    const x = view.scrollX;
    const y = view.scrollY;
    const put = () => {
      for (const [el, top] of marks) if (el.scrollTop !== top) el.scrollTop = top;
      if (Math.abs(view.scrollY - y) > 1 || Math.abs(view.scrollX - x) > 1) view.scrollTo(x, y);
    };
    run();
    put();
    view.requestAnimationFrame(() => {
      put();
      view.requestAnimationFrame(put);
    });
  }

  private outerBox(): HTMLElement {
    let node: HTMLElement = this;
    while (node.parentElement && node.parentElement !== document.body && node.parentElement !== document.documentElement) {
      const parent = node.parentElement;
      const sections = [...parent.children].filter((el) => el.tagName !== "SCRIPT" && el.tagName !== "STYLE");
      if (sections.length > 1) return node;
      node = parent;
    }
    return node;
  }

  private pin() {
    const cfg = getConfig(this.config);
    const sticky = flag(cfg.sticky);
    const outer = this.outerBox();
    if (this.pinned && this.pinned !== outer) this.release();
    this.pinned = outer;
    outer.style.position = sticky ? "sticky" : "";
    outer.style.top = sticky ? "0" : "";
    outer.style.zIndex = sticky ? "40" : "";
    this.opened.forEach((el) => { el.style.overflow = ""; });
    this.opened = [];
    if (!sticky) return;
    let node = outer.parentElement;
    while (node && node !== document.body && node !== document.documentElement) {
      const flow = getComputedStyle(node);
      if (flow.overflowY === "auto" || flow.overflowY === "scroll") break;
      if (flow.overflowY === "hidden" || flow.overflowX === "hidden") {
        node.style.overflow = "clip";
        this.opened.push(node);
      }
      node = node.parentElement;
    }
  }

  private release() {
    if (this.pinned) {
      this.pinned.style.position = this.pinned.style.top = this.pinned.style.zIndex = "";
      this.pinned = null;
    }
    this.opened.forEach((el) => { el.style.overflow = ""; });
    this.opened = [];
  }

  render() {
    const cfg = getConfig(this.config);
    const brand = localizedString(cfg.brand) || ((window as any).Salla?.config?.get?.("store.name") as string) || "";
    const mark = localizedString(cfg.mark);
    const links = getCollectionItems<Record<string, any>>(cfg.links, "links")
      .map((item) => ({ label: localizedString(item.label), url: linkHref(item.url) || "#" }))
      .filter((item) => item.label);
    const logo = (this.dark && cfg.logo_dark) || cfg.logo;

    return html`${announceStrips(cfg, "bh", "mortar", `bh-root ${schemeOf(cfg)}`, announceTone(cfg))}
    <header class=${`bh-root bh-bar ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <nav class="bh-nav bh-wrap ${this.open ? "is-open" : ""}">
        <a href=${linkHref(cfg.home_url) || "#"} class="bh-logo" aria-label=${brand}>
          ${logo ? html`<img src=${logo} alt=${brand} />` : html`<b>${brand}</b>`}
        </a>
        ${mark ? html`<span class="bh-mark">${mark}</span>` : nothing}
        ${links.length ? html`<ul>${links.map((item) => html`<li><a href=${item.url} @click=${() => { this.open = false; }}>${item.label}</a></li>`)}</ul>` : nothing}
        <span class="bh-tools">${this.showMode(cfg) ? html`<button type="button" class="bh-tone" aria-pressed=${this.dark ? "true" : "false"} aria-label=${this.dark ? t({ ar: "التبديل إلى الوضع الفاتح", en: "Switch to light mode" }) : t({ ar: "التبديل إلى الوضع الداكن", en: "Switch to dark mode" })} @mousedown=${(event: Event) => event.preventDefault()} @click=${() => this.place(() => { applyTone(this.dark ? "light" : "dark"); this.dark = currentTone() === "dark"; })}>
          ${this.dark
            ? html`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor" /><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6" /></g></svg>`
            : html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14.5 2.4a9 9 0 1 0 7.1 13.6A8 8 0 0 1 14.5 2.4z" /></svg>`}
        </button>` : nothing}
        <button type="button" class="bh-menu" aria-expanded=${this.open ? "true" : "false"} aria-label=${t({ ar: "القائمة", en: "Menu" })} @click=${() => { this.open = !this.open; }}>☰</button></span>
      </nav>
      <span class="bh-kilim" aria-hidden="true"></span>
    </header>`;
  }
}
