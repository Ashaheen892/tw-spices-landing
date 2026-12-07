var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function flag(value) {
  const raw = unwrapValue(value);
  if (raw === !0 || raw === 1) return !0;
  if (typeof raw == "string") {
    const text = raw.trim().toLowerCase();
    return text === "true" || text === "1" || text === "on" || text === "yes";
  }
  return !1;
}
__name(flag, "flag");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function salla() {
  return window.Salla;
}
__name(salla, "salla");
function landingSettings() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("theme.settings")) || {};
}
__name(landingSettings, "landingSettings");
function isLandingPage() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("page.is_landing_page")) === !0;
}
__name(isLandingPage, "isLandingPage");
function pageMode() {
  var _a;
  const value = landingSettings().page_for_product;
  return typeof value == "boolean" || value == null ? value === !1 ? "promotion" : "product" : typeof value == "string" ? value === "promotion" ? "promotion" : "product" : Array.isArray(value) && ((_a = value[0]) == null ? void 0 : _a.value) === "promotion" ? "promotion" : "product";
}
__name(pageMode, "pageMode");
function landingProductId() {
  var _a, _b;
  if (!isLandingPage() || pageMode() !== "product") return null;
  const id = (_b = (_a = landingSettings().product) == null ? void 0 : _a.value) == null ? void 0 : _b[0];
  return id ? String(id) : null;
}
__name(landingProductId, "landingProductId");
function mainButton() {
  const settings = landingSettings();
  return { text: String(settings.main_btn_text || ""), url: String(settings.main_btn_url || "") };
}
__name(mainButton, "mainButton");
function openCheckout() {
  const checkout = document.querySelector(".s-block--fast-checkout"), layout = checkout == null ? void 0 : checkout.getAttribute("data-layout");
  if (window.innerWidth < 1024 || layout === "side-drawer" || !checkout) {
    window.dispatchEvent(new CustomEvent("open-checkout-drawer"));
    return;
  }
  checkout.scrollIntoView({ behavior: "smooth", block: "center" });
}
__name(openCheckout, "openCheckout");
function renderCta(labelValue, fallbackUrl = "", tone = "solid") {
  const label = localizedString(labelValue).trim();
  if (!label) return nothing;
  const cls = tone === "ghost" ? "bh-btn ghost" : tone === "light" ? "bh-btn light" : "bh-btn", productPage = !!landingProductId(), demo = !isLandingPage();
  if (productPage || demo && !fallbackUrl)
    return html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
  const href = (isLandingPage() && pageMode() === "promotion" ? mainButton().url : "") || fallbackUrl;
  return href ? html`<a class=${cls} href=${href}>${label}</a>` : html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
}
__name(renderCta, "renderCta");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "bh-dark" : scheme === "light" ? "bh-light" : "bh-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla2 = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla2 == null ? void 0 : salla2.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function injectStyles(id, css2) {
  markEditing();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=Scheherazade+New:wght@400;700&family=Harmattan:wght@400;500;600;700&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("bh-kit-font", on), document.getElementById("bh-fonts")) return;
  const link = document.createElement("link");
  link.id = "bh-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("bh-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--bh-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".bh-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".bh-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#3a1a10; --ink-soft:#5a3426; --muted:#90715f; --line:#ead7bd; --page:#fbf3e6; --card:#fffaf2; --soft:#f2e3cb; --soft-2:#e6d1b0; --accent:#c0392b; --accent-2:#e1a12b;", DARK = "--ink:#f6e8d6; --ink-soft:#e1cdb4; --muted:#b39a82; --line:rgba(246,232,214,.13); --page:#1a0f0a; --card:#251710; --soft:#311f16; --soft-2:#3d281d; --accent:#e0574a; --accent-2:#f0b84a;", baseCss = `
html[data-lp-editing="0"] .bh-empty, html[data-lp-editing="0"] .bh-hint { display: none !important; }
.bh-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.bh-host) { background: #fbf3e6; }
html.bh-mode-light { ${LIGHT} }
html.bh-mode-dark { ${DARK} }
html.bh-mode-dark body:has(.bh-host) { background: #1a0f0a; }
.component-card:has(> .bh-host:not(:empty)) { min-height: 0; }
.bh-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--bh-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.bh-kit-font .bh-root { --display:'Scheherazade New', serif; --sans:'Harmattan', system-ui, sans-serif; font-family: var(--sans); }
.bh-root.bh-light { ${LIGHT} }
.bh-root.bh-dark, html.bh-mode-dark .bh-root.bh-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.bh-mode-light) body:has(.bh-host) { background: #1a0f0a; }
  html:not(.bh-mode-light) .bh-root.bh-auto { ${DARK} }
}
.bh-root *, .bh-root *::before, .bh-root *::after { box-sizing: border-box; }
.bh-root img { max-width: 100%; display: block; }
.bh-root :where(a) { color: inherit; text-decoration: none; }
.bh-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.bh-root :where(ul, ol) { padding: 0; list-style: none; }
.bh-root :where(button, a, input, select, textarea) { font: inherit; }
.bh-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.bh-sec { padding-block: clamp(56px, 8vw, 112px); }
.bh-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.bh-head.is-start { margin-inline: 0; text-align: start; }
.bh-lead { color: var(--muted); margin-top: 10px; }
.bh-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.bh-root a.bh-btn, .bh-root button.bh-btn { color: var(--color-primary-reverse, #fff); }
.bh-root a.bh-btn.ghost, .bh-root button.bh-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.bh-root a.bh-btn.ghost:hover, .bh-root button.bh-btn.ghost:hover { border-color: var(--ink); }
.bh-root a.bh-btn.light, .bh-root button.bh-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.bh-btn:focus-visible, .bh-root a:focus-visible, .bh-root button:focus-visible, .bh-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.bh-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.bh-rev.in { opacity: 1; transform: none; }
.bh-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.bh-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.bh-hint { font-size: .72rem; color: var(--muted); }
.bh-kicker { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 8px; color: var(--accent); font-size: .92rem; font-weight: 700; }
.bh-kicker::before { content: ""; width: 0; height: 0; border-inline: 7px solid transparent; border-bottom: 12px solid var(--accent-2); }
.bh-h2 { font-family: var(--display); font-weight: 700; font-size: clamp(2.2rem, 5vw, 3.4rem); line-height: 1.4; }
.bh-btn { border-radius: 999px 999px 10px 10px; padding-inline: 30px; font-weight: 700; }
.bh-btn:hover { transform: translateY(-2px); }
.bh-card { background: var(--card); border-radius: 24px; }
@media (prefers-reduced-motion: reduce) {
  .bh-rev { opacity: 1; transform: none; transition: none; }
  .bh-root *, .bh-root *::before, .bh-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function localDigits(value) {
  const text = String(value);
  return getLocale() === "en" ? text : text.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}
__name(localDigits, "localDigits");
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
function img(src, alt, extra = "") {
  const url = String(src || "").trim();
  return url ? html`<img class=${extra} src=${url} alt=${alt} loading="lazy" decoding="async" />` : html`<span class="bh-ph ${extra}" aria-hidden="true"></span>`;
}
__name(img, "img");
function parseEnd(value) {
  const m = String(value ?? "").trim().replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s]+(\d{1,2}):(\d{2}))?/);
  if (!m) return null;
  const at = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), m[4] ? Number(m[4]) : 23, m[5] ? Number(m[5]) : 59).getTime();
  return Number.isFinite(at) ? at : null;
}
__name(parseEnd, "parseEnd");
function partsOf(end) {
  const left = Math.max(0, end - Date.now());
  return {
    d: Math.floor(left / 864e5),
    h: Math.floor(left % 864e5 / 36e5),
    m: Math.floor(left % 36e5 / 6e4),
    s: Math.floor(left % 6e4 / 1e3),
    over: left <= 0
  };
}
__name(partsOf, "partsOf");
function mount(host, id, css2) {
  host.classList.add("bh-host"), injectFonts(), injectStyles("bh-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `.bh-of-pop { position: fixed; inset: 0; z-index: 130; display: grid; place-items: center; padding: 20px; background: rgba(10,10,14,.6); animation: bh-ofin .35s ease; }
@keyframes bh-ofin { from { opacity: 0; } }
.bh-of-popin { position: relative; width: min(94vw, 760px); max-height: 92vh; overflow: auto; }
.bh-of-x { position: absolute; z-index: 6; top: 10px; inset-inline-end: 10px; width: 38px; height: 38px; border: 0; border-radius: 50%; background: #fff; color: #222; font-size: 1rem; cursor: pointer; box-shadow: 0 6px 14px -8px rgba(0,0,0,.5); }
.bh-of-code { display: flex; flex-wrap: wrap; align-items: stretch; gap: 0; width: fit-content; max-width: 100%; }
.bh-of-code code { padding: 10px 18px; font: 800 1.15rem/1.4 ui-monospace, monospace; letter-spacing: .14em; }
.bh-of-code button { padding: 10px 16px; border: 0; font: inherit; font-weight: 700; cursor: pointer; }
.bh-of-time b { font-variant-numeric: tabular-nums; }
.bh-of-note { display: block; opacity: .75; font-size: .76rem; }
.bh-of-pic img, .bh-of-pic .bh-ph { width: 100%; height: 100%; object-fit: cover; }

.bh-of-card { position: relative; display: grid; gap: 20px; align-items: center; max-width: 820px; margin-inline: auto; padding: clamp(34px, 5vw, 50px) clamp(24px, 4vw, 44px); background: #fffaf2; color: #3a1a10; border-inline: 2px dashed #c9b190; }
.bh-of-card::before, .bh-of-card::after { content: ""; position: absolute; inset-inline: 0; height: 12px; background: #fffaf2; -webkit-mask: linear-gradient(135deg, transparent 33%, #000 33%, #000 66%, transparent 66%) 0 0 / 18px 18px, linear-gradient(45deg, transparent 33%, #000 33%, #000 66%, transparent 66%) 0 0 / 18px 18px; mask: linear-gradient(135deg, transparent 33%, #000 33%, #000 66%, transparent 66%) 0 0 / 18px 18px, linear-gradient(45deg, transparent 33%, #000 33%, #000 66%, transparent 66%) 0 0 / 18px 18px; }
.bh-of-card::before { top: -11px; }
.bh-of-card::after { bottom: -11px; transform: scaleY(-1); }
@container (min-width: 760px) { .bh-of-card { grid-template-columns: auto 1fr 180px; } }
.bh-of-stamp { position: absolute; top: 18px; inset-inline-end: 22px; display: grid; place-items: center; width: 64px; height: 64px; border-radius: 50%; border: 3px double #c0392b; color: #c0392b; font-size: 1.6rem; transform: rotate(-14deg); }
.bh-of-big { font-family: var(--display); font-size: clamp(3.6rem, 9vw, 5.4rem); font-weight: 700; line-height: 1; color: #c0392b; }
.bh-of-body { display: grid; gap: 10px; justify-items: start; }
.bh-of-kick { font-family: ui-monospace, monospace; font-size: .8rem; letter-spacing: .12em; color: #8a4b2a; }
.bh-of-title { font-family: var(--display); font-weight: 700; font-size: clamp(1.8rem, 4vw, 2.6rem); line-height: 1.3; }
.bh-of-code { border: 2px dashed #3a1a10; }
.bh-of-code code { color: #3a1a10; }
.bh-of-code button { background: #3a1a10; color: #fbf3e6; }
.bh-of-time { font-family: ui-monospace, monospace; }
.bh-of-pic { aspect-ratio: 1; border-radius: 999px 999px 16px 16px; overflow: hidden; }`, _SoukOffer = class _SoukOffer extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.copied = !1, this.pop = !1, this.tick = 0, this.timers = [];
  }
  firstUpdated() {
    const cfg = getConfig(this.config), key = "bh-offer-seen";
    parseEnd(cfg.ends) && this.timers.push(window.setInterval(() => {
      if (!this.isConnected) return this.clear();
      this.tick++;
    }, 1e3));
    let editing = document.documentElement.dataset.lpEditing === "1";
    try {
      window.self !== window.top && (editing = !0);
    } catch {
      editing = !0;
    }
    let seen = !1;
    try {
      seen = sessionStorage.getItem(key) === "1";
    } catch {
      seen = !1;
    }
    flag(cfg.popup) && !editing && !seen && this.timers.push(window.setTimeout(() => {
      if (this.isConnected) {
        this.pop = !0;
        try {
          sessionStorage.setItem(key, "1");
        } catch {
        }
      }
    }, Math.max(1, numOf(cfg.delay, 8)) * 1e3));
  }
  clear() {
    this.timers.forEach((id) => {
      window.clearInterval(id), window.clearTimeout(id);
    }), this.timers = [];
  }
  async copy(code) {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const area = document.createElement("textarea");
      area.value = code, document.body.appendChild(area), area.select();
      try {
        document.execCommand("copy");
      } catch {
      }
      area.remove();
    }
    this.copied = !0, window.setTimeout(() => {
      this.copied = !1;
    }, 1800);
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "bh-souk-offer", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config);
    this.tick;
    const code = String(cfg.code || "").trim(), end = parseEnd(cfg.ends), p = end ? partsOf(end) : null, card = /* @__PURE__ */ __name((inPop) => html`<div class=${`bh-of-card ${inPop ? "is-pop" : "bh-rev"}`}>
      <span class="bh-of-stamp" aria-hidden="true">✲</span>
      ${localizedString(cfg.percent) ? html`<p class="bh-of-big">${localizedString(cfg.percent)}</p>` : nothing}
      <div class="bh-of-body">
        ${localizedString(cfg.kicker) ? html`<p class="bh-of-kick">${localizedString(cfg.kicker)}</p>` : nothing}
        ${localizedString(cfg.title) ? html`<h2 class="bh-of-title">${localizedString(cfg.title)}</h2>` : nothing}
        ${localizedString(cfg.text) ? html`<p class="bh-of-text">${localizedString(cfg.text)}</p>` : nothing}
        ${code ? html`<div class="bh-of-code"><code>${code}</code><button type="button" @click=${() => this.copy(code)}>${this.copied ? t({ ar: "تم النسخ ✓", en: "Copied ✓" }) : t({ ar: "انسخ الكود", en: "Copy code" })}</button></div>` : nothing}
        ${p && !p.over ? html`<p class="bh-of-time" role="timer">${t({ ar: "ينتهي خلال", en: "Ends in" })} <b>${localDigits(p.d)}</b>${t({ ar: "ي", en: "d" })} <b>${localDigits(String(p.h).padStart(2, "0"))}</b>:<b>${localDigits(String(p.m).padStart(2, "0"))}</b>:<b>${localDigits(String(p.s).padStart(2, "0"))}</b></p>` : nothing}
        ${renderCta(cfg.button, String(cfg.url || ""))}
        ${localizedString(cfg.note) ? html`<small class="bh-of-note">${localizedString(cfg.note)}</small>` : nothing}
      </div>
      ${cfg.image ? html`<figure class="bh-of-pic">${img(cfg.image, localizedString(cfg.title))}</figure>` : nothing}
    </div>`, "card");
    return html`<section id="offer" class=${`bh-root bh-sec bh-of ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bh-wrap">${card(!1)}</div>
      ${this.pop ? html`<div class="bh-of-pop" role="dialog" aria-modal="true" aria-label=${localizedString(cfg.title)} @click=${(e) => {
      e.target === e.currentTarget && (this.pop = !1);
    }}>
        <div class="bh-of-popin"><button type="button" class="bh-of-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => {
      this.pop = !1;
    }}>✕</button>${card(!0)}</div>
      </div>` : nothing}
    </section>`;
  }
};
__name(_SoukOffer, "SoukOffer");
let SoukOffer = _SoukOffer;
__decorateClass([
  property({ type: Object })
], SoukOffer.prototype, "config");
__decorateClass([
  state()
], SoukOffer.prototype, "copied");
__decorateClass([
  state()
], SoukOffer.prototype, "pop");
__decorateClass([
  state()
], SoukOffer.prototype, "tick");
typeof SoukOffer < "u" && SoukOffer.registerSallaComponent("salla-souk-offer");
export {
  SoukOffer as default
};
