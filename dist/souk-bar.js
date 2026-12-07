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
function isRtl() {
  return (document.documentElement.dir || (getLocale() === "ar" ? "rtl" : "ltr")) === "rtl";
}
__name(isRtl, "isRtl");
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
const COPIES = 12, ROTATE_MS = 4200, ANN_THUMB = {
  drop: { w: 28, h: 28 },
  seal: { w: 28, h: 28 },
  frame: { w: 36, h: 27 },
  pill: { w: 40, h: 24 },
  lens: { w: 38, h: 24 },
  blob: { w: 30, h: 30 },
  paw: { w: 28, h: 28 },
  crumb: { w: 30, h: 30 },
  gem: { w: 24, h: 24 },
  page: { w: 24, h: 30 },
  pot: { w: 34, h: 26 },
  leaf: { w: 30, h: 30 },
  wheel: { w: 28, h: 28 },
  screen: { w: 40, h: 26 },
  petal: { w: 30, h: 30 },
  tent: { w: 34, h: 28 },
  comb: { w: 30, h: 26 },
  dial: { w: 28, h: 28 },
  cloud: { w: 38, h: 26 },
  pixel: { w: 28, h: 28 },
  tag: { w: 38, h: 24 },
  clip: { w: 26, h: 32 },
  bubble: { w: 28, h: 28 },
  mortar: { w: 34, h: 26 }
}, lookCss = /* @__PURE__ */ __name((p, look) => {
  const box = ANN_THUMB[look], size = `.${p}-ann__media { width: ${box.w}px; height: ${box.h}px; }`;
  return look === "drop" ? `${size}
.${p}-ann__media { border-radius: 50% 0 50% 50%; box-shadow: 0 0 0 1px color-mix(in srgb, currentColor 40%, transparent); }
.${p}-ann__label { letter-spacing: .04em; }
.${p}-ann__item .${p}-ann__text::after { content: "✦"; width: auto; height: auto; border-radius: 0; background: none; font-size: .62rem; opacity: .75; }` : look === "seal" ? `${size}
.${p}-ann__media { border-radius: 0; clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%); }
.${p}-ann__item .${p}-ann__text::after { width: .5rem; height: .5rem; background: none; border: 1.5px solid currentColor; opacity: .7; }` : look === "frame" ? `${size}
.${p}-ann__media { border-radius: 0; outline: 1px solid currentColor; outline-offset: 2px; }
.${p}-ann__label { text-transform: uppercase; letter-spacing: .08em; font-size: .78rem; }
.${p}-ann__item .${p}-ann__text::after { width: 1.4rem; height: 1px; border-radius: 0; opacity: .55; }` : look === "crumb" ? `${size}
.${p}-ann__media { border-radius: 34%; outline: 2px dotted currentColor; outline-offset: 3px; }
.${p}-ann__item .${p}-ann__text::after { content: "•••"; width: auto; height: auto; border-radius: 0; background: none; font-size: .6rem; letter-spacing: .15em; opacity: .7; }` : look === "gem" ? `${size}
.${p}-ann__media { border-radius: 4px; transform: rotate(45deg); box-shadow: 0 0 0 1.5px currentColor; margin-inline: 4px; }
.${p}-ann__item .${p}-ann__text::after { width: .45rem; height: .45rem; border-radius: 1px; transform: rotate(45deg); opacity: .7; }` : look === "page" ? `${size}
.${p}-ann__media { border-radius: 2px 8px 2px 2px; clip-path: polygon(0 0, 72% 0, 100% 22%, 100% 100%, 0 100%); }
.${p}-ann__label { font-style: italic; }
.${p}-ann__item .${p}-ann__text::after { content: "§"; width: auto; height: auto; border-radius: 0; background: none; font-size: .8rem; opacity: .7; }` : look === "pot" ? `${size}
.${p}-ann__media { border-radius: 4px 4px 14px 14px; border-top: 3px solid currentColor; }
.${p}-ann__item .${p}-ann__text::after { width: 1rem; height: .3rem; border-radius: 0 0 6px 6px; opacity: .6; }` : look === "leaf" ? `${size}
.${p}-ann__media { border-radius: 0 50%; }
.${p}-ann__item .${p}-ann__text::after { width: .6rem; height: .6rem; border-radius: 0 50%; opacity: .7; }` : look === "wheel" ? `${size}
.${p}-ann__media { border-radius: 50%; box-shadow: 0 0 0 3px currentColor, 0 0 0 5px color-mix(in srgb, currentColor 25%, transparent); }
.${p}-ann__label { text-transform: uppercase; letter-spacing: .06em; font-weight: 800; }
.${p}-ann__item .${p}-ann__text::after { width: 1.1rem; height: .3rem; border-radius: 0; transform: skewX(-25deg); opacity: .7; }` : look === "petal" ? `${size}
.${p}-ann__media { border-radius: 50% 0; transform: rotate(45deg) scale(.86); }
.${p}-ann__media img { transform: rotate(-45deg) scale(1.3); }
.${p}-ann__item .${p}-ann__text::after { content: "❀"; width: auto; height: auto; border-radius: 0; background: none; font-size: .8rem; opacity: .75; }` : look === "tent" ? `${size}
.${p}-ann__media { border-radius: 0; clip-path: polygon(50% 0, 100% 100%, 0 100%); }
.${p}-ann__label { letter-spacing: .03em; font-weight: 700; }
.${p}-ann__item .${p}-ann__text::after { width: .7rem; height: .5rem; border-radius: 0; clip-path: polygon(50% 0, 100% 100%, 0 100%); opacity: .7; }` : look === "comb" ? `${size}
.${p}-ann__media { border-radius: 0; clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%); }
.${p}-ann__item .${p}-ann__text::after { width: .6rem; height: .52rem; border-radius: 0; clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%); opacity: .7; }` : look === "dial" ? `${size}
.${p}-ann__media { border-radius: 50%; border: 2px solid currentColor; box-sizing: border-box; }
.${p}-ann__label { font-variant-numeric: tabular-nums; letter-spacing: .05em; }
.${p}-ann__item .${p}-ann__text::after { width: .55rem; height: .55rem; background: none; border: 1.5px solid currentColor; box-shadow: inset 0 0 0 1.5px transparent; opacity: .7; }` : look === "cloud" ? `${size}
.${p}-ann__media { border-radius: 60% 60% 40% 40% / 70% 70% 30% 30%; }
.${p}-ann__item .${p}-ann__text::after { width: .5rem; height: .5rem; box-shadow: .45rem .05rem 0 -.05rem currentColor; opacity: .55; margin-inline-end: .5rem; }` : look === "pixel" ? `${size}
.${p}-ann__media { border-radius: 0; clip-path: polygon(0 20%, 20% 20%, 20% 0, 80% 0, 80% 20%, 100% 20%, 100% 80%, 80% 80%, 80% 100%, 20% 100%, 20% 80%, 0 80%); }
.${p}-ann__label { text-transform: uppercase; letter-spacing: .1em; font-weight: 800; }
.${p}-ann__item .${p}-ann__text::after { width: .5rem; height: .5rem; border-radius: 0; box-shadow: .6rem 0 0 currentColor; opacity: .8; margin-inline-end: .6rem; }` : look === "tag" ? `${size}
.${p}-ann__media { border-radius: 3px; clip-path: polygon(22% 0, 100% 0, 100% 100%, 22% 100%, 0 50%); }
.${p}-ann__item .${p}-ann__text::after { width: .9rem; height: .5rem; border-radius: 1px; clip-path: polygon(30% 0, 100% 0, 100% 100%, 30% 100%, 0 50%); opacity: .7; }` : look === "clip" ? `${size}
.${p}-ann__media { border-radius: 2px; box-shadow: 3px 3px 0 currentColor; transform: rotate(-4deg); }
.${p}-ann__label { font-weight: 600; }
.${p}-ann__item .${p}-ann__text::after { width: .3rem; height: .9rem; border-radius: 999px; background: none; border: 1.5px solid currentColor; opacity: .7; }` : look === "bubble" ? `${size}
.${p}-ann__media { border-radius: 50%; box-shadow: inset -3px -3px 0 color-mix(in srgb, #fff 45%, transparent), 0 0 0 1.5px color-mix(in srgb, currentColor 45%, transparent); }
.${p}-ann__item .${p}-ann__text::after { width: .55rem; height: .55rem; background: none; border: 1.5px solid currentColor; box-shadow: .5rem -.35rem 0 -.12rem currentColor; opacity: .7; margin-inline-end: .5rem; }` : look === "mortar" ? `${size}
.${p}-ann__media { border-radius: 2px 2px 50% 50% / 2px 2px 70% 70%; border-top: 3px double currentColor; }
.${p}-ann__item .${p}-ann__text::after { content: "✲"; width: auto; height: auto; border-radius: 0; background: none; font-size: .75rem; opacity: .75; }` : look === "screen" ? `${size}
.${p}-ann__media { border-radius: 6px; box-shadow: 0 0 0 2px currentColor; }
.${p}-ann__item .${p}-ann__text::after { content: "▸"; width: auto; height: auto; border-radius: 0; background: none; font-size: .7rem; opacity: .8; }` : look === "lens" ? `${size}
.${p}-ann__media { border-radius: 50%; box-shadow: 0 0 0 2px currentColor, 0 0 0 4px color-mix(in srgb, currentColor 20%, transparent); }
.${p}-ann__item .${p}-ann__text::after { width: .9rem; height: .45rem; border-radius: 50%; background: none; border: 1.5px solid currentColor; opacity: .7; }` : look === "blob" ? `${size}
.${p}-ann__media { border-radius: 38% 62% 55% 45% / 45% 40% 60% 55%; transform: rotate(-6deg); }
.${p}-ann__label { font-weight: 700; }
.${p}-ann__item .${p}-ann__text::after { content: "★"; width: auto; height: auto; border-radius: 0; background: none; font-size: .7rem; opacity: .85; }` : look === "paw" ? `${size}
.${p}-ann__media { border-radius: 50%; outline: 2px dashed color-mix(in srgb, currentColor 55%, transparent); outline-offset: 2px; }
.${p}-ann__item .${p}-ann__text::after { width: .42rem; height: .42rem; box-shadow: .55rem -.3rem 0 currentColor, -.55rem -.3rem 0 currentColor; opacity: .6; margin-inline: .7rem; }` : `${size}
.${p}-ann__media { border-radius: 999px; box-shadow: 0 0 0 2px color-mix(in srgb, currentColor 25%, transparent); }
.${p}-ann__item .${p}-ann__text::after { width: .5rem; height: .5rem; opacity: .55; }`;
}, "lookCss");
function announceCss(prefix, look = "pill") {
  const p = prefix;
  return `
.${p}-ann.${p}-ann {
  --ann-fill: var(--ann-bg-light, var(--ann-bg, var(--color-primary)));
  --ann-text: var(--ann-ink-light, var(--ann-ink, var(--color-primary-reverse, #fff)));
  overflow: hidden;
  padding-block: 5px;
  border: 0;
  font-family: var(--font-main, inherit);
  background: var(--ann-fill);
  color: var(--ann-text);
}
html.${p}-mode-dark .${p}-ann.${p}-auto, .${p}-ann.${p}-dark {
  --ann-fill: var(--ann-bg-dark, var(--ann-bg-light, var(--ann-bg, var(--color-primary))));
  --ann-text: var(--ann-ink-dark, var(--ann-ink-light, var(--ann-ink, var(--color-primary-reverse, #fff))));
}
.${p}-ann__still {
  display: flex;
  justify-content: center;
  padding: 5px 1.5rem;
  text-align: center;
  font-size: 15px;
  font-weight: 500;
  line-height: 26px;
}
.${p}-ann__list {
  display: flex;
  align-items: center;
  margin: 0;
  padding: 5px 0;
  list-style: none;
  white-space: nowrap;
}
.${p}-ann__item {
  flex: none;
  display: flex;
  align-items: center;
  font-size: 15px;
  font-weight: 500;
  line-height: 26px;
  animation: ${p}-ann-ltr var(--ann-speed, 18s) linear infinite;
}
.${p}-ann.is-rtl .${p}-ann__item { animation-name: ${p}-ann-rtl; }
.${p}-ann.is-back .${p}-ann__item { animation-name: ${p}-ann-ltr-back; }
.${p}-ann.is-rtl.is-back .${p}-ann__item { animation-name: ${p}-ann-rtl-back; }
.${p}-ann__list:hover .${p}-ann__item { animation-play-state: paused; }
.${p}-ann__text {
  display: inline-flex;
  align-items: center;
  gap: .6rem;
  padding-inline: 1.5rem;
}
.${p}-ann__item .${p}-ann__text::after {
  content: "";
  width: .35rem;
  height: .35rem;
  margin-inline-start: .9rem;
  border-radius: 50%;
  background: currentColor;
  opacity: .55;
  flex: none;
}
.${p}-ann__still .${p}-ann__text { padding-inline: 0; }
.${p}-ann__link { display: inline-flex; align-items: center; gap: .6rem; color: inherit; text-decoration: none; }
.${p}-ann__link:hover .${p}-ann__label { text-decoration: underline; text-underline-offset: 3px; }
.${p}-ann__link:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
.${p}-ann__media {
  flex: none;
  display: inline-grid;
  place-items: center;
  overflow: hidden;
  background: color-mix(in srgb, currentColor 16%, transparent);
}
.${p}-ann__media img { display: block; width: 100%; height: 100%; object-fit: cover; }
.${p}-ann__media i { font-size: 15px; line-height: 1; }
.${p}-ann__media.is-hint {
  width: auto;
  padding-inline: .45rem;
  border: 1px dashed currentColor;
  background: color-mix(in srgb, currentColor 10%, transparent);
  clip-path: none;
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
  direction: ltr;
}
.${p}-anns { display: grid; }
.${p}-anns.is-stack > .${p}-ann + .${p}-ann { box-shadow: inset 0 1px 0 color-mix(in srgb, currentColor 18%, transparent); }
.${p}-anns.is-stack > .${p}-ann:nth-child(even):not(.is-own) { background-color: color-mix(in srgb, var(--ann-fill) 84%, #000); }
.${p}-anns.is-rotate > .${p}-ann { grid-area: 1 / 1; opacity: 0; visibility: hidden; transition: opacity .45s ease, visibility 0s linear .45s; }
.${p}-anns.is-rotate > .${p}-ann.is-on { opacity: 1; visibility: visible; transition: opacity .45s ease; }
@keyframes ${p}-ann-ltr { to { transform: translateX(-100%); } }
@keyframes ${p}-ann-rtl { to { transform: translateX(100%); } }
@keyframes ${p}-ann-ltr-back { from { transform: translateX(-100%); } to { transform: translateX(0); } }
@keyframes ${p}-ann-rtl-back { from { transform: translateX(100%); } to { transform: translateX(0); } }
@media (prefers-reduced-motion: reduce) {
  .${p}-ann .${p}-ann__item { animation: none !important; }
  .${p}-ann__item[aria-hidden="true"] { display: none; }
  .${p}-ann__list { justify-content: center; }
  .${p}-ann__item .${p}-ann__text::after { display: none; }
  .${p}-anns.is-rotate > .${p}-ann { transition: none; }
}
${lookCss(p, look)}
`;
}
__name(announceCss, "announceCss");
function announceTone(cfg) {
  const paint = /* @__PURE__ */ __name((key, variable) => {
    const value = String(cfg[key] || "").trim();
    return value ? `${variable}:${value}` : "";
  }, "paint");
  return [
    paint("announce_bg", "--ann-bg-light"),
    paint("announce_ink", "--ann-ink-light"),
    paint("announce_bg_dark", "--ann-bg-dark"),
    paint("announce_ink_dark", "--ann-ink-dark")
  ].filter(Boolean).join(";");
}
__name(announceTone, "announceTone");
function marquee(prefix, extraClass, style, body, own = !1, go = "") {
  const rtl = isRtl();
  return html`<div class="${prefix}-ann${rtl ? " is-rtl" : ""}${go === (rtl ? "left" : "right") ? " is-back" : ""}${own ? " is-own" : ""} ${extraClass}" style=${style}>
    <ul class="${prefix}-ann__list">
      ${Array.from({ length: COPIES }, (_, index) => html`<li class="${prefix}-ann__item" aria-hidden=${index ? "true" : "false"}><span class="${prefix}-ann__text">${body}</span></li>`)}
    </ul>
  </div>`;
}
__name(marquee, "marquee");
function readStrips(cfg) {
  if (!Array.isArray(cfg.bars)) {
    const text = localizedString(cfg.announce).trim();
    return text ? [{ text, media: "none", icon: "", image: "", link: "", still: String(unwrapValue(cfg.announce_mode) || "move") === "still", go: "", bg: "", ink: "" }] : [];
  }
  return getCollectionItems(cfg.bars, "bars").map((row) => {
    const kind = String(unwrapValue(row.media) || "none"), motion = String(unwrapValue(row.motion) || "right");
    return {
      text: localizedString(row.text).trim(),
      media: kind === "icon" || kind === "image" ? kind : "none",
      icon: String(unwrapValue(row.icon) || "").trim(),
      image: String(unwrapValue(row.image) || "").trim(),
      link: linkHref(row.link),
      still: motion === "still",
      go: motion === "left" || motion === "right" ? motion : "",
      bg: String(row.bg || "").trim(),
      ink: String(row.ink || "").trim()
    };
  }).filter((row) => row.text);
}
__name(readStrips, "readStrips");
function stripBody(prefix, look, row) {
  const box = ANN_THUMB[look];
  let media = nothing;
  row.media === "icon" && row.icon ? media = html`<span class="${prefix}-ann__media is-icon" aria-hidden="true"><i class=${row.icon}></i></span>` : row.media === "image" && row.image ? media = html`<span class="${prefix}-ann__media"><img src=${row.image} alt="" width=${box.w * 2} height=${box.h * 2} loading="lazy" decoding="async" /></span>` : row.media === "image" && (media = html`<span class="${prefix}-ann__media is-hint ${prefix}-hint" aria-hidden="true">${box.w * 4}×${box.h * 4}</span>`);
  const inner = html`${media}<span class="${prefix}-ann__label">${row.text}</span>`;
  return row.link ? html`<a class="${prefix}-ann__link" href=${row.link}>${inner}</a>` : inner;
}
__name(stripBody, "stripBody");
function announceStrips(cfg, prefix, look, extraClass = "", tone = "") {
  const rows = readStrips(cfg);
  if (!rows.length) return nothing;
  const rotate = rows.length > 1 && String(unwrapValue(cfg.bars_layout) || "stack") === "rotate", strips = rows.map((row, index) => {
    const own = !!(row.bg || row.ink), style = [row.bg ? `--ann-fill:${row.bg}` : "", row.ink ? `--ann-text:${row.ink}` : ""].filter(Boolean).join(";"), body = stripBody(prefix, look, row);
    return row.still || rotate ? html`<div class="${prefix}-ann ${prefix}-ann__still${own ? " is-own" : ""}${rotate && index === 0 ? " is-on" : ""} ${extraClass}" style=${style} aria-hidden=${rotate && index ? "true" : "false"}><span class="${prefix}-ann__text">${body}</span></div>` : marquee(prefix, extraClass, style, body, own, row.go);
  });
  return html`<div class="${prefix}-anns ${rotate ? "is-rotate" : "is-stack"}" style=${tone} data-ann-rotate=${rotate ? String(rows.length) : "0"} role="region" aria-label=${isRtl() ? "إعلانات المتجر" : "Store announcements"}>${strips}</div>`;
}
__name(announceStrips, "announceStrips");
const timers = /* @__PURE__ */ new WeakMap();
function rotateStrips(root, prefix) {
  root.querySelectorAll(`.${prefix}-anns`).forEach((group) => {
    const count = Number(group.dataset.annRotate || 0), running = timers.get(group);
    if (running && running.count === count || (running && window.clearInterval(running.id), timers.delete(group), count < 2)) return;
    let index = 0;
    if (!group.dataset.annHold) {
      group.dataset.annHold = "0";
      const hold = /* @__PURE__ */ __name((on) => () => {
        group.dataset.annHold = on ? "1" : "0";
      }, "hold");
      group.addEventListener("mouseenter", hold(!0)), group.addEventListener("mouseleave", hold(!1)), group.addEventListener("focusin", hold(!0)), group.addEventListener("focusout", hold(!1));
    }
    const id = window.setInterval(() => {
      if (group.dataset.annHold === "1" || document.hidden) return;
      const items = [...group.children];
      items.length && (index = (index + 1) % items.length, items.forEach((item, at) => {
        item.classList.toggle("is-on", at === index), item.setAttribute("aria-hidden", at === index ? "false" : "true");
      }));
    }, ROTATE_MS);
    timers.set(group, { id, count });
  });
}
__name(rotateStrips, "rotateStrips");
function stopStrips(root, prefix) {
  root.querySelectorAll(`.${prefix}-anns`).forEach((group) => {
    const running = timers.get(group);
    running && window.clearInterval(running.id), timers.delete(group);
  });
}
__name(stopStrips, "stopStrips");
const TONE_KEY = "bh-landing-tone";
function applyTone(mode) {
  document.documentElement.classList.remove("bh-mode-light", "bh-mode-dark"), document.documentElement.classList.add(mode === "dark" ? "bh-mode-dark" : "bh-mode-light");
  try {
    localStorage.setItem(TONE_KEY, mode);
  } catch {
  }
  window.dispatchEvent(new CustomEvent("bh-tone"));
}
__name(applyTone, "applyTone");
function currentTone() {
  return document.documentElement.classList.contains("bh-mode-dark") ? "dark" : "light";
}
__name(currentTone, "currentTone");
function savedTone() {
  try {
    const saved = localStorage.getItem(TONE_KEY);
    return saved === "dark" || saved === "light" ? saved : "";
  } catch {
    return "";
  }
}
__name(savedTone, "savedTone");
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
  document.documentElement.classList.toggle("bh-kit-font", on);
  const current = document.getElementById("bh-fonts");
  if (!on) {
    current == null || current.remove();
    return;
  }
  if (current) return;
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
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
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
}`, _SoukBar = class _SoukBar extends LitElement {
  constructor() {
    super(...arguments), this.open = !1, this.dark = !1, this.stop = () => {
    }, this.pinned = null, this.opened = [], this.modeKey = "";
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.classList.add("bh-host"), injectFonts(), injectStyles("bh-base", baseCss), injectStyles("bh-announce", announceCss("bh", "mortar")), injectStyles("bh-souk-bar", css);
    const stopLocale = watchLocale(this), stopReveal = watchReveal(this), onTone = /* @__PURE__ */ __name(() => {
      this.dark = currentTone() === "dark";
    }, "onTone");
    window.addEventListener("bh-tone", onTone), this.stop = () => {
      stopLocale(), stopReveal(), window.removeEventListener("bh-tone", onTone), this.release();
    };
  }
  willUpdate() {
    const cfg = getConfig(this.config);
    setKitFont(this.kitFont(cfg));
    const key = `${unwrapValue(cfg.default_mode) || "light"}|${this.showMode(cfg)}`;
    key !== this.modeKey && (this.modeKey = key, applyTone(this.openingMode(cfg)), this.dark = currentTone() === "dark");
  }
  disconnectedCallback() {
    stopStrips(this, "bh"), this.stop(), super.disconnectedCallback();
  }
  updated() {
    rotateStrips(this, "bh"), this.pin();
  }
  showMode(cfg) {
    return cfg.show_mode_toggle == null || cfg.show_mode_toggle === "" ? !0 : flag(cfg.show_mode_toggle);
  }
  /** Missing or off inherits the Salla store font. On uses the kit typeface. */
  kitFont(cfg) {
    return cfg.use_kit_font == null || cfg.use_kit_font === "" ? !1 : flag(cfg.use_kit_font);
  }
  openingMode(cfg) {
    const base = String(unwrapValue(cfg.default_mode) || "light");
    if (this.showMode(cfg)) {
      const saved = savedTone();
      if (saved) return saved;
    }
    return base === "system" ? window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : base === "dark" ? "dark" : "light";
  }
  /** Keep the page where it was. Focusing the sticky header otherwise jumps to the top. */
  place(run) {
    const view = this.ownerDocument.defaultView;
    if (!view) {
      run();
      return;
    }
    const nodes = /* @__PURE__ */ new Set([this.ownerDocument.documentElement, this.ownerDocument.body]);
    this.ownerDocument.scrollingElement && nodes.add(this.ownerDocument.scrollingElement);
    let node = this;
    for (; node; )
      nodes.add(node), node = node.parentElement;
    const marks = [...nodes].map((el) => [el, el.scrollTop]), x = view.scrollX, y = view.scrollY, put = /* @__PURE__ */ __name(() => {
      for (const [el, top] of marks) el.scrollTop !== top && (el.scrollTop = top);
      (Math.abs(view.scrollY - y) > 1 || Math.abs(view.scrollX - x) > 1) && view.scrollTo(x, y);
    }, "put");
    run(), put(), view.requestAnimationFrame(() => {
      put(), view.requestAnimationFrame(put);
    });
  }
  outerBox() {
    let node = this;
    for (; node.parentElement && node.parentElement !== document.body && node.parentElement !== document.documentElement; ) {
      const parent = node.parentElement;
      if ([...parent.children].filter((el) => el.tagName !== "SCRIPT" && el.tagName !== "STYLE").length > 1) return node;
      node = parent;
    }
    return node;
  }
  pin() {
    const cfg = getConfig(this.config), sticky = flag(cfg.sticky), outer = this.outerBox();
    if (this.pinned && this.pinned !== outer && this.release(), this.pinned = outer, outer.style.position = sticky ? "sticky" : "", outer.style.top = sticky ? "0" : "", outer.style.zIndex = sticky ? "40" : "", this.opened.forEach((el) => {
      el.style.overflow = "";
    }), this.opened = [], !sticky) return;
    let node = outer.parentElement;
    for (; node && node !== document.body && node !== document.documentElement; ) {
      const flow = getComputedStyle(node);
      if (flow.overflowY === "auto" || flow.overflowY === "scroll") break;
      (flow.overflowY === "hidden" || flow.overflowX === "hidden") && (node.style.overflow = "clip", this.opened.push(node)), node = node.parentElement;
    }
  }
  release() {
    this.pinned && (this.pinned.style.position = this.pinned.style.top = this.pinned.style.zIndex = "", this.pinned = null), this.opened.forEach((el) => {
      el.style.overflow = "";
    }), this.opened = [];
  }
  render() {
    var _a, _b, _c;
    const cfg = getConfig(this.config), brand = localizedString(cfg.brand) || ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.config) == null ? void 0 : _b.get) == null ? void 0 : _c.call(_b, "store.name")) || "", mark = localizedString(cfg.mark), links = getCollectionItems(cfg.links, "links").map((item) => ({ label: localizedString(item.label), url: linkHref(item.url) || "#" })).filter((item) => item.label), logo = this.dark && cfg.logo_dark || cfg.logo;
    return html`${announceStrips(cfg, "bh", "mortar", `bh-root ${schemeOf(cfg)}`, announceTone(cfg))}
    <header class=${`bh-root bh-bar ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <nav class="bh-nav bh-wrap ${this.open ? "is-open" : ""}">
        <a href=${linkHref(cfg.home_url) || "#"} class="bh-logo" aria-label=${brand}>
          ${logo ? html`<img src=${logo} alt=${brand} />` : html`<b>${brand}</b>`}
        </a>
        ${mark ? html`<span class="bh-mark">${mark}</span>` : nothing}
        ${links.length ? html`<ul>${links.map((item) => html`<li><a href=${item.url} @click=${() => {
      this.open = !1;
    }}>${item.label}</a></li>`)}</ul>` : nothing}
        <span class="bh-tools">${this.showMode(cfg) ? html`<button type="button" class="bh-tone" aria-pressed=${this.dark ? "true" : "false"} aria-label=${this.dark ? t({ ar: "التبديل إلى الوضع الفاتح", en: "Switch to light mode" }) : t({ ar: "التبديل إلى الوضع الداكن", en: "Switch to dark mode" })} @mousedown=${(event) => event.preventDefault()} @click=${() => this.place(() => {
      applyTone(this.dark ? "light" : "dark"), this.dark = currentTone() === "dark";
    })}>
          ${this.dark ? html`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor" /><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6" /></g></svg>` : html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14.5 2.4a9 9 0 1 0 7.1 13.6A8 8 0 0 1 14.5 2.4z" /></svg>`}
        </button>` : nothing}
        <button type="button" class="bh-menu" aria-expanded=${this.open ? "true" : "false"} aria-label=${t({ ar: "القائمة", en: "Menu" })} @click=${() => {
      this.open = !this.open;
    }}>☰</button></span>
      </nav>
      <span class="bh-kilim" aria-hidden="true"></span>
    </header>`;
  }
};
__name(_SoukBar, "SoukBar");
let SoukBar = _SoukBar;
__decorateClass([
  property({ type: Object })
], SoukBar.prototype, "config");
__decorateClass([
  state()
], SoukBar.prototype, "open");
__decorateClass([
  state()
], SoukBar.prototype, "dark");
typeof SoukBar < "u" && SoukBar.registerSallaComponent("salla-souk-bar");
export {
  SoukBar as default
};
