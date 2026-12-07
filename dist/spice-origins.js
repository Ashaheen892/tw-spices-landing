var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property } from "lit/decorators.js";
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
function linkHref(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value.trim();
  if (Array.isArray(value)) return linkHref(value[0]);
  if (typeof value == "object") {
    const obj = value;
    if (obj.url) return linkHref(obj.url);
    if ("value" in obj) return linkHref(obj.value);
    if (obj.href) return linkHref(obj.href);
  }
  return "";
}
__name(linkHref, "linkHref");
function getCollectionItems(items, prefix) {
  return Array.isArray(items) ? items.map((item) => {
    if (!item || typeof item != "object") return {};
    const normalized = {};
    for (const [key, val] of Object.entries(item))
      normalized[key.startsWith(`${prefix}.`) ? key.slice(prefix.length + 1) : key] = val;
    return normalized;
  }) : [];
}
__name(getCollectionItems, "getCollectionItems");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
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
      const salla = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla == null ? void 0 : salla.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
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
function emptyCopy() {
  return html`<p class="bh-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function heading(cfg, extra = "") {
  const kicker = localizedString(cfg.kicker), title = localizedString(cfg.title), text = localizedString(cfg.text);
  return !kicker && !title && !text ? nothing : html`<header class="bh-head ${extra}">
    ${kicker ? html`<p class="bh-kicker">${kicker}</p>` : nothing}
    ${title ? html`<h2 class="bh-h2">${title}</h2>` : nothing}
    ${text ? html`<p class="bh-lead">${text}</p>` : nothing}
  </header>`;
}
__name(heading, "heading");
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
const css = `.bh-so { display: flex; flex-wrap: wrap; justify-content: center; gap: 24px 18px; }
.bh-so-sack { position: relative; display: grid; justify-items: center; align-content: end; gap: 6px; width: 170px; height: 210px; padding: 16px 12px; border-radius: 30% 30% 22px 22px / 22% 22% 22px 22px; background: #d9bf94; color: #3a1a10; text-align: center; box-shadow: inset 0 -10px 0 rgba(0,0,0,.08); }
.bh-so-sack::before { content: ""; position: absolute; top: 22px; left: 26%; right: 26%; height: 8px; border-radius: 4px; background: #8a4b2a; }
.bh-so-sack figure { position: absolute; top: 40px; width: 96px; height: 96px; border-radius: 50%; overflow: hidden; background: rgba(255,255,255,.3); }
.bh-so-sack img { width: 100%; height: 100%; object-fit: cover; }
.bh-so-sack figure span { display: grid; place-items: center; height: 100%; font-family: var(--display); font-size: 2.2rem; }
.bh-so-sack small { font-size: .76rem; opacity: .8; }`, _SpiceOrigins = class _SpiceOrigins extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "bh-spice-origins", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), items = rows(cfg, "items").map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) })).filter((row) => row.name || row.logo), inner = /* @__PURE__ */ __name((row) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</figure>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}`, "inner");
    return html`<section id="brands" class=${`bh-root bh-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bh-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="bh-so">${items.map((row, at) => row.url ? html`<a class="bh-so-sack bh-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>` : html`<div class="bh-so-sack bh-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_SpiceOrigins, "SpiceOrigins");
let SpiceOrigins = _SpiceOrigins;
__decorateClass([
  property({ type: Object })
], SpiceOrigins.prototype, "config");
typeof SpiceOrigins < "u" && SpiceOrigins.registerSallaComponent("salla-spice-origins");
export {
  SpiceOrigins as default
};
