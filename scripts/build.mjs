#!/usr/bin/env node
// Génère outputs/*.html en injectant les fichiers de inputs/ dans templates/.
// Aucune dépendance : Node >= 18.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const tailwind = () => read("styles/tailwind.css");
const strip = (s) => s.replace(/<[^>]*>/g, "").trim();
const titleCase = (s) => s.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

function fill(template, values, name) {
  const out = template.replace(/\{\{([A-Z_]+)\}\}/g, (_, k) => {
    if (!(k in values)) throw new Error(`${name}: placeholder {{${k}}} sans valeur`);
    return values[k];
  });
  return out;
}

function need(obj, path, file) {
  const v = path.split(".").reduce((o, k) => o?.[k], obj);
  if (v === undefined) throw new Error(`${file}: champ manquant "${path}"`);
  return v;
}

// --- Tâche 1 : portail legacy (HTML) -> tableau de bord moderne ---
function portal(html) {
  const brand = /class="navbar-brand"[^>]*>([^<]+)</.exec(html)?.[1];
  const kpis = [...html.matchAll(/<h2 class="[^"]*">([^<]+)<\/h2>/g)].map((m) => m[1].trim());
  if (!brand || kpis.length < 4) throw new Error("task1_legacy_portal.html: marque ou 4 KPI introuvables");
  // Classes écrites en toutes lettres pour que Tailwind les détecte (npm run css).
  const badge = {
    HEALTHY: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    "HIGH LOAD": "bg-amber-500/10 text-amber-400 border-amber-500/30",
  };
  const badgeDefault = "bg-slate-500/10 text-slate-400 border-slate-500/30";
  const rows = [...html.matchAll(/<tr><td>(.*?)<\/tr>/g)].map((m) => {
    const [id, region, cpu, status] = [...("<td>" + m[1]).matchAll(/<td>(.*?)<\/td>/g)].map((c) => strip(c[1]));
    const c = badge[status] ?? badgeDefault;
    return `<tr class="hover:bg-slate-800/40 transition-colors">
                  <td class="py-3 px-4 font-mono font-medium text-white">${esc(id)}</td>
                  <td class="py-3 px-4 text-slate-400">${esc(region)}</td>
                  <td class="py-3 px-4 font-semibold text-slate-200">${esc(cpu)}</td>
                  <td class="py-3 px-4"><span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold border ${c}">${esc(status)}</span></td>
                  <td class="py-3 px-4 text-right"><button class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300">Diagnostics</button></td>
                </tr>`;
  });
  if (!rows.length) throw new Error("task1_legacy_portal.html: aucune ligne de tableau");
  return {
    TAILWIND_CSS: tailwind(),
    PORTAL_TITLE: esc(brand),
    KPI_NODES: esc(kpis[0]),
    KPI_HEALTH: esc(kpis[1]),
    KPI_BANDWIDTH: esc(kpis[2]),
    KPI_TICKETS: esc(kpis[3]),
    TABLE_ROWS: rows.join("\n                "),
  };
}

// --- Tâche 2 : spec arcade (JSON) -> casse-briques ---
function arcade(spec, f) {
  const n = (p) => {
    const v = need(spec, p, f);
    if (typeof v !== "number") throw new Error(`${f}: "${p}" doit être un nombre`);
    return v;
  };
  return {
    GAME_TITLE: esc(titleCase(need(spec, "target", f))),
    CANVAS_WIDTH: n("canvas.width"),
    CANVAS_HEIGHT: n("canvas.height"),
    PADDLE_WIDTH: n("paddle.width"),
    PADDLE_HEIGHT: n("paddle.height"),
    BALL_RADIUS: n("ball.radius"),
    BRICK_ROWS: n("grid.rows"),
    BRICK_COLS: n("grid.cols"),
    BRICK_WIDTH: n("grid.brick_width"),
    BRICK_HEIGHT: n("grid.brick_height"),
  };
}

// --- Tâche 3 : flux (JSON) -> assistant ---
const wizard = (flow, f) => ({ TAILWIND_CSS: tailwind(), FLOW_TITLE: esc(need(flow, "flow_name", f)) });

const tasks = [
  ["task1_modernized_dashboard.html", "modernized_saas_template.html", () => portal(read("inputs/task1_legacy_portal.html"))],
  ["task2_retro_arcade_rebuilder.html", "retro_arcade_template.html", () => arcade(JSON.parse(read("inputs/task2_arcade_spec.json")), "task2_arcade_spec.json")],
  ["task3_enterprise_flow_studio.html", "enterprise_flow_template.html", () => wizard(JSON.parse(read("inputs/task3_wizard_flow.json")), "task3_wizard_flow.json")],
];

mkdirSync(join(root, "outputs"), { recursive: true });
for (const [out, tpl, values] of tasks) {
  writeFileSync(join(root, "outputs", out), fill(read(`templates/${tpl}`), values(), tpl));
  console.log(`✔ outputs/${out}`);
}

// Un gabarit non référencé ici serait ignoré en silence : on l'interdit.
const known = new Set(tasks.map((t) => t[1]));
for (const f of readdirSync(join(root, "templates"))) {
  if (!known.has(f)) throw new Error(`templates/${f} n'est associé à aucune tâche dans scripts/build.mjs`);
}
