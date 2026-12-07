var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { html, LitElement, nothing } from "lit";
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
function digits(value) {
  return (typeof value == "string" ? value : localizedString(value)).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/\D/g, "");
}
__name(digits, "digits");
function telHref(value) {
  const raw = (typeof value == "string" ? value : localizedString(value)).trim(), num = digits(raw);
  return num ? raw.startsWith("+") ? `tel:+${num}` : num.startsWith("00") ? `tel:+${num.slice(2)}` : `tel:${num}` : "";
}
__name(telHref, "telHref");
function contactActions(cfg) {
  const phone = digits(cfg.phone), wa = digits(cfg.whatsapp), email = String(cfg.email || "").trim(), message = localizedString(cfg.whatsapp_message), out = [];
  return phone && out.push({ kind: "tel", kicker: localizedString(cfg.phone_label) || t({ ar: "اتصال", en: "Call" }), value: localizedString(cfg.phone_text) || phone, href: telHref(cfg.phone) }), wa && out.push({ kind: "wa", kicker: localizedString(cfg.whatsapp_label) || t({ ar: "واتساب", en: "WhatsApp" }), value: localizedString(cfg.whatsapp_text) || t({ ar: "واتساب", en: "WhatsApp" }), href: `https://wa.me/${wa}${message ? `?text=${encodeURIComponent(message)}` : ""}` }), email.includes("@") && out.push({ kind: "mail", kicker: localizedString(cfg.email_label) || t({ ar: "البريد", en: "Email" }), value: email, href: `mailto:${email}` }), out;
}
__name(contactActions, "contactActions");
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
const css = `.bh-ac { max-width: 640px; margin-inline: auto; display: grid; justify-items: center; gap: 12px; padding: clamp(60px, 9vw, 100px) clamp(22px, 5vw, 50px) clamp(28px, 4vw, 44px); border-radius: 999px 999px 30px 30px; background: var(--accent); color: #fff; text-align: center; box-shadow: inset 0 0 0 10px rgba(255,255,255,.12); }
.bh-ac .bh-h2, .bh-ac .bh-kicker { color: inherit; }
.bh-ac-text { opacity: .9; }
.bh-ac-hours { font-weight: 700; color: #ffe2a3; }
.bh-ac-acts { display: grid; gap: 8px; width: 100%; margin-top: 8px; }
.bh-ac-acts a { display: grid; gap: 2px; padding: 14px 18px; border-radius: 16px; background: #fff; color: #3a1a10; }
.bh-ac-acts small { color: var(--accent); font-weight: 700; font-size: .76rem; }
.bh-ac-acts b { overflow-wrap: anywhere; }`, _AttarCall = class _AttarCall extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "bh-attar-call", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), actions = contactActions(cfg);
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
};
__name(_AttarCall, "AttarCall");
let AttarCall = _AttarCall;
__decorateClass([
  property({ type: Object })
], AttarCall.prototype, "config");
typeof AttarCall < "u" && AttarCall.registerSallaComponent("salla-attar-call");
export {
  AttarCall as default
};
