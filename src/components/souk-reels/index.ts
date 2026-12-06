import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { watchReels } from "../../utils/reels.js";
import { clipUrl, isFileClip, frameSrc } from "../../utils/video.js";
import { mount } from "../../utils/section.js";

const css = `.bh-rl-media { position: relative; overflow: hidden; background: #111; }
.bh-rl-media > video, .bh-rl-media > img, .bh-rl-media > iframe, .bh-rl-media > .bh-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border: 0; }
.bh-rl-tap { position: absolute; z-index: 2; inset: 0; border: 0; background: transparent; cursor: pointer; }
.bh-rl-snd { position: absolute; z-index: 3; top: 10px; inset-inline-end: 10px; padding: 3px 10px; border-radius: 999px; background: rgba(0,0,0,.55); color: #fff; font-size: .7rem; pointer-events: none; }

.bh-rl-ar { display: grid; grid-auto-flow: column; grid-auto-columns: clamp(200px, 23vw, 260px); gap: 16px; overflow-x: auto; padding-bottom: 10px; justify-content: safe center; }
.bh-rl-win { display: grid; gap: 10px; padding: 10px 10px 16px; border-radius: 999px 999px 18px 18px; background: var(--card); border: 2px solid var(--accent); }
.bh-rl-win .bh-rl-media { aspect-ratio: 9 / 15; border-radius: 999px 999px 10px 10px; }
.bh-rl-win .bh-rl-snd { top: 26%; }
.bh-rl-win b, .bh-rl-win small { text-align: center; }
.bh-rl-win small { color: var(--muted); font-size: .8rem; }`;

export default class SoukReels extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private active = -1;
  @state() private opened: number[] = [];
  @state() private at = 0;
  private stopReels = () => {};
  protected updated() {
    this.stopReels();
    this.stopReels = watchReels(this);
  }
  private tap(index: number, video: string) {
    this.at = index;
    if (!video) return;
    if (!isFileClip(video)) {
      if (!this.opened.includes(index)) this.opened = [...this.opened, index];
      return;
    }
    this.active = this.active === index ? -1 : index;
    this.querySelectorAll<HTMLVideoElement>("video[data-reel]").forEach((el) => {
      const mine = Number(el.dataset.reel) === this.active;
      el.muted = !mine;
      if (mine) void el.play().catch(() => undefined);
    });
  }
  private media(clip: { video: string; poster: string; name: string }, index: number) {
    const file = clip.video && isFileClip(clip.video);
    const frame = clip.video && !file && this.opened.includes(index);
    return html`${file
      ? html`<video data-reel=${index} src=${clip.video} poster=${clip.poster || nothing} muted loop playsinline preload="metadata" aria-label=${clip.name}></video>`
      : frame
        ? html`<iframe src=${frameSrc(clip.video)} title=${clip.name} allow="autoplay; encrypted-media; picture-in-picture"></iframe>`
        : clip.poster ? html`<img src=${clip.poster} alt=${clip.name} loading="lazy" />` : html`<span class="bh-ph"></span>`}
      ${frame ? nothing : html`<button type="button" class="bh-rl-tap" aria-label=${file ? (this.active === index ? t({ ar: "كتم الصوت", en: "Mute" }) : t({ ar: "تشغيل بالصوت", en: "Play with sound" })) : t({ ar: "تشغيل الفيديو", en: "Play video" })} @click=${() => this.tap(index, clip.video)}></button>`}
      ${clip.video && !frame ? html`<span class="bh-rl-snd" aria-hidden="true">${file && this.active === index ? t({ ar: "بالصوت", en: "Sound on" }) : t({ ar: "▶ اضغط للصوت", en: "▶ Tap for sound" })}</span>` : nothing}`;
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "bh-souk-reels", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopReels();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const clips = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ video: clipUrl(row.video), poster: String(row.poster || "").trim(), name: localizedString(row.name), detail: localizedString(row.detail), button: localizedString(row.button), url: String(row.url || "").trim() }))
      .filter((row) => row.video || row.poster);
    const at = Math.min(this.at, Math.max(0, clips.length - 1));
    void at;
    return html`<section id="reels" class=${`bh-root bh-sec  ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="bh-wrap">
        ${heading(cfg)}
        ${clips.length ? html`<div class="bh-rl-ar">${clips.map((clip, i) => html`<article class="bh-rl-win bh-rev" style=${`--i:${i % 4}`}>
          <div class="bh-rl-media">${this.media(clip, i)}</div>
          <b>${clip.name}</b>${clip.detail ? html`<small>${clip.detail}</small>` : nothing}
          ${clip.button ? renderCta(clip.button, clip.url) : nothing}
        </article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
