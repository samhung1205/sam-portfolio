/* =========================================================
   render-data.mjs — 建置時把 js/data.js 轉成頁面片段
   ---------------------------------------------------------
   2026-12 改版：卡片、時間軸、技能與聯絡清單原本由 js/main.js 在瀏覽器
   渲染，JavaScript 沒跑就是空白。改為 build.mjs 產生頁面時直接寫進
   HTML，沿用原本的 class（.card / .project-feature / .timeline ...），
   所以外觀、hover 與捲動淡入都不變。

   用法：在 _src/pages/*.html 寫 {{data:片段名稱}} 或 {{icon:名稱}}。
   ========================================================= */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import { icon, fillIcons } from "./icons.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

/** data.js 是一般瀏覽器腳本（window.siteData = ...），用空的 window 執行取值。 */
export function loadSiteData(rootDir = ROOT) {
  const sandbox = { window: {} };
  runInNewContext(readFileSync(join(rootDir, "js", "data.js"), "utf8"), sandbox);
  if (!sandbox.window.siteData) throw new Error("js/data.js 沒有設定 window.siteData");
  return sandbox.window.siteData;
}

const esc = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const ARROW =
  '<svg class="arrow" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 8H14M9 3L14 8L9 13" /></svg>';

/* 外部網址與 PDF 開新分頁，站內連結維持原分頁（沿用原本的規則）。 */
const linkAttrs = (href) => (/^https?:|\.pdf(?:[?#]|$)/i.test(href) ? ' target="_blank" rel="noopener"' : "");

function thumbHtml(p, extraClass, { zoom }) {
  const cls = `card__thumb ${extraClass}`.trim();
  if (!p.image) return "";
  const pos = p.image.position ? ` style="object-position: ${esc(p.image.position)}"` : "";
  const img = `<img src="${esc(p.image.src)}" alt="${esc(p.image.alt)}" width="${p.image.width}" height="${p.image.height}" loading="lazy" decoding="async"${pos} />`;
  // 作品頁沿用原本「點縮圖看完整截圖」；首頁每件作品只留一個入口。
  return zoom && p.image.full
    ? `<a class="${cls} card__thumb--image" href="${esc(p.image.full)}" target="_blank" rel="noopener" aria-label="${esc(p.name)}：開啟完整截圖（新分頁）">${img}</a>`
    : `<div class="${cls} card__thumb--image">${img}</div>`;
}

function linksHtml(links) {
  if (!links || !links.length) return "";
  const [main, ...rest] = links;
  return `<div class="card__footer">
            <a class="card__case-cta" href="${esc(main.href)}"${linkAttrs(main.href)}>${esc(main.label)}${ARROW}</a>${rest
              .map((l) => `\n            <a href="${esc(l.href)}"${linkAttrs(l.href)}>${esc(l.label)}</a>`)
              .join("")}
          </div>`;
}

/**
 * 作品卡。
 * @param {"feature"|"large"|"small"} size  橫幅｜研究用大卡｜小卡
 * @param {boolean} home                    首頁：只放一句說明與一個入口
 */
function workHtml(p, { size, home = false }) {
  const kind = home ? p.kind : p.worksKind || p.kind;
  const text = home ? p.brief : p.summary;
  const links = home ? (p.links || []).slice(0, 1) : p.links;
  const feature = size === "feature";
  const thumb = thumbHtml(p, feature ? "project-feature__thumb" : "", { zoom: !home });
  const cls = feature ? "project-feature" : `card project-card project-card--${size}`;
  const body = [
    kind ? `<p class="card__kind">${esc(kind)}</p>` : "",
    `<h3 class="card__title">${esc(p.name)}</h3>`,
    `<p class="card__summary">${esc(text)}</p>`,
    !home && p.role ? `<p class="card__meta">${esc(p.role)}</p>` : "",
    linksHtml(links),
  ].filter(Boolean);
  return `        <article id="project-${esc(p.id)}" class="${cls}${home ? " is-linked" : ""} reveal">
          ${thumb ? `${thumb}\n          ` : ""}<div class="${feature ? "project-feature__body" : "card__body"}">
          ${body.join("\n          ")}
          </div>
        </article>`;
}

function timelineHtml(items) {
  return (items || [])
    .map(
      (it) => `          <div class="timeline__item reveal">
            <div class="timeline__date">${esc(it.date)}</div>
            <h3 class="timeline__title">${esc(it.title)}</h3>${it.org ? `\n            <div class="timeline__org">${esc(it.org)}</div>` : ""}${
              it.desc ? `\n            <p>${esc(it.desc)}</p>` : ""
            }
          </div>`
    )
    .join("\n");
}

function skillsHtml(groups) {
  return (groups || [])
    .map(
      (g) => `          <section class="skill-group reveal">
            <h3 class="skill-group__title">${icon(g.icon)} ${esc(g.label)}</h3>
            <p class="skill-group__items">${(g.items || []).map(esc).join(" · ")}</p>${
              g.evidence ? `\n            <p class="skill-group__evidence">${esc(g.evidence)}</p>` : ""
            }
          </section>`
    )
    .join("\n");
}

function servicesHtml(list) {
  return (list || [])
    .map(
      (s) => `          <a class="service-tile" href="services.html#${esc(s.anchor)}">
            ${icon(s.icon)}
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.desc)}</p>
            ${ARROW}
          </a>`
    )
    .join("\n");
}

export function createDataRenderer(data) {
  const shown = data.projects.filter((p) => p.visible !== false);
  const inSection = (name) => shown.filter((p) => p.section === name);
  const home = shown.filter((p) => p.home).sort((a, b) => a.home - b.home);
  const cards = (list, opts) => list.map((p) => workHtml(p, opts)).join("\n");

  const fragments = {
    "home-services": () => servicesHtml(data.services),
    "home-lead": () => cards(home.slice(0, 1), { size: "feature", home: true }),
    "home-works": () => cards(home.slice(1), { size: "small", home: true }),
    "works-web": () => cards(inSection("web"), { size: "feature" }),
    "works-research": () => cards(inSection("research"), { size: "large" }),
    "works-contest": () => cards(inSection("contest"), { size: "feature" }),
    "works-personal": () => cards(inSection("personal"), { size: "small" }),
    "resume-education": () => timelineHtml(data.resume.education),
    "resume-experience": () => timelineHtml(data.resume.experience),
    "resume-awards": () => timelineHtml(data.resume.awards),
    "skills-groups": () => skillsHtml(data.skills),
  };

  /** 把頁面來源裡的 {{data:x}} / {{icon:x}} 換成 HTML；名稱打錯直接報錯。 */
  return (content) =>
    fillIcons(
      content.replace(/[ \t]*\{\{data:([\w-]+)\}\}/g, (_, key) => {
        if (!fragments[key]) throw new Error(`render-data: 沒有名為 "${key}" 的片段`);
        return fragments[key]().replace(/\n[ \t]+(?=\n)/g, ""); // 沒填的欄位不留空行
      })
    );
}
