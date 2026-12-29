#!/usr/bin/env node
/**
 * Metalate MCP Server (Zero-Dependency, Live-API Backed)
 * Gives Claude Desktop, Cursor, Antigravity, and chemistry research agents live
 * read-only access to https://metalate.com/api/ (1,084+ specialty metal salts & complexes).
 */
import readline from "node:readline";

const API_BASE = (process.env.METALATE_API_BASE || "https://metalate.com/api").replace(/\/$/, "");
const DOMAIN = "https://metalate.com";
const CACHE_TTL_MS = 15 * 60 * 1000;

let catalogCache = null;
let catalogAt = 0;
let seriesCache = null;
let guidesCache = null;
const dossierCache = new Map();

async function fetchJson(relPath) {
  const url = `${API_BASE}/${relPath.replace(/^\//, "")}`;
  let lastErr;
  for (let i = 1; i <= 3; i++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "metalate-mcp/1.0" } });
      if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
      return await res.json();
    } catch (e) {
      lastErr = e;
      if (i < 3) await new Promise((r) => setTimeout(r, 800 * i));
    }
  }
  throw lastErr;
}

async function getCatalog() {
  if (catalogCache && Date.now() - catalogAt < CACHE_TTL_MS) return catalogCache;
  catalogCache = await fetchJson("catalog.json");
  catalogAt = Date.now();
  return catalogCache;
}

async function getSeriesMap() {
  if (!seriesCache) {
    const data = await fetchJson("series.json");
    seriesCache = new Map(data.series.map((s) => [s.slug, s]));
  }
  return seriesCache;
}

async function getGuides() {
  if (!guidesCache) {
    guidesCache = await fetchJson("guides.json");
  }
  return guidesCache;
}

async function getDossier(sku) {
  const key = sku.toUpperCase();
  if (!dossierCache.has(key)) {
    dossierCache.set(key, await fetchJson(`product/${key}.json`));
  }
  return dossierCache.get(key);
}

const TOOLS = [
  {
    name: "search_compounds",
    description:
      "Search Metalate's live catalog of 1,084+ specialty metal salts & coordination complexes (metalate.com) by CAS number, SKU, chemical name/abbreviation, metal element, or series slug.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "CAS number, SKU, name, or keyword (e.g. 'XPhos Pd G4', '1599466-81-5', 'TEMAH', '4CzIPN')" },
        element: { type: "string", description: "Element symbol filter (e.g. 'Pd', 'Ir', 'Pt', 'Ru', 'Zr', 'Hf')" },
        limit: { type: "integer", description: "Max results (default 10, max 30)" },
      },
    },
  },
  {
    name: "get_compound_dossier",
    description:
      "Retrieve the full technical dossier for a specific Metalate SKU or CAS: formula, MW, metal wt%, SMILES/InChIKey, physicochemical properties, NMR/IR/redox/TGA key data, 5-section bilingual technical monograph, and canonical metalate.com URLs.",
    inputSchema: {
      type: "object",
      properties: {
        skuOrCas: { type: "string", description: "Metalate SKU (e.g. 'MT-1586') or CAS number (e.g. '1599466-81-5')" },
        lang: { type: "string", enum: ["en", "zh"], description: "Response language (default 'en')" },
      },
      required: ["skuOrCas"],
    },
  },
  {
    name: "compare_series",
    description:
      "Return Metalate's side-by-side chemical property comparison matrix and literature application cases for a compound series (by seriesSlug or any SKU in that series).",
    inputSchema: {
      type: "object",
      properties: {
        seriesOrSku: { type: "string", description: "Series slug (e.g. 'phosphine-complexes', 'tfsi-fsi-salts') or SKU (e.g. 'MT-1586')" },
        lang: { type: "string", enum: ["en", "zh"], description: "Response language (default 'en')" },
      },
      required: ["seriesOrSku"],
    },
  },
  {
    name: "get_selection_guides",
    description:
      "Search or retrieve Metalate's 35 peer-reviewed bilingual technical selection guides (comparison tables, scale-up rules, FAQs, and primary DOIs) by topic keyword, SKU, or guide slug.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Optional topic keyword, slug, or SKU (e.g. 'Pd G4', 'ALD', 'battery', 'perovskite', 'MT-1586'). Omit to list all 35 guides." },
        lang: { type: "string", enum: ["en", "zh"], description: "Response language (default 'en')" },
      },
    },
  },
  {
    name: "build_quote_request",
    description:
      "Generate a structured CSV and Markdown inquiry sheet for one or more Metalate SKUs with target quantities and contact instructions (sales@metalate.com).",
    inputSchema: {
      type: "object",
      properties: {
        items: {
          type: "array",
          items: {
            type: "object",
            properties: {
              sku: { type: "string" },
              quantity: { type: "string", description: "e.g. '5 g', '100 g', '1 kg'" },
              notes: { type: "string", description: "Optional packaging/moisture/atmosphere requirement" },
            },
            required: ["sku"],
          },
        },
      },
      required: ["items"],
    },
  },
];

async function handleToolCall(name, args = {}) {
  const catalog = await getCatalog();
  const bySku = new Map(catalog.products.map((p) => [p.sku.toUpperCase(), p]));

  if (name === "search_compounds") {
    const toks = (args.query || "").trim().toLowerCase().split(/\s+/).filter(Boolean);
    const el = (args.element || "").trim().toLowerCase();
    const limit = Math.min(Math.max(Number(args.limit) || 10, 1), 30);
    const all = catalog.products.filter((p) => {
      if (el && !p.elements.some((e) => e.toLowerCase() === el)) return false;
      const hay = `${p.sku} ${p.cas || ""} ${(p.cas || "").replaceAll("-", "")} ${p.nameZh} ${p.nameEn} ${p.seriesZh} ${p.seriesEn} ${p.seriesSlug} ${p.formula || ""} ${p.inchikey || ""}`.toLowerCase();
      return toks.every((k) => hay.includes(k));
    });
    return {
      source: DOMAIN,
      catalogSize: catalog.products.length,
      totalMatched: all.length,
      results: all.slice(0, limit).map(({ keyData, smiles, ...r }) => r),
    };
  }

  if (name === "get_compound_dossier") {
    const key = String(args.skuOrCas || "").trim().toUpperCase();
    const z = args.lang === "zh";
    const p = bySku.get(key) || catalog.products.find((x) => (x.cas || "").toUpperCase() === key);
    if (!p) return { error: `Not listed in the Metalate catalog: '${args.skuOrCas}'` };
    const d = await getDossier(p.sku);
    const pick = (o) => (o ? (z ? o.zh : o.en) : null);
    const props = d.properties
      ? {
          appearance: z ? d.properties.appearanceZh : d.properties.appearanceEn,
          mpBp: z ? d.properties.mpBpZh : d.properties.mpBpEn,
          solubility: z ? d.properties.solubilityZh : d.properties.solubilityEn,
          sensitivity: z ? d.properties.sensitivityZh : d.properties.sensitivityEn,
          storage: z ? d.properties.storageZh : d.properties.storageEn,
        }
      : null;
    return {
      sku: d.sku, cas: (z && d.casNoteZh) || d.cas, nameEn: d.nameEn, nameZh: d.nameZh,
      series: z ? d.seriesZh : d.seriesEn, seriesSlug: d.seriesSlug, elements: d.elements,
      formula: d.formula, mw: d.mw, metalContent: d.metalContent, smiles: d.smiles, inchikey: d.inchikey,
      url: z ? d.urlZh : d.urlEn,
      properties: props,
      keyData: (d.keyData || []).map((k) => ({ parameter: z ? k.labelZh : k.labelEn, value: z ? k.valueZh : k.valueEn })),
      monograph: Object.fromEntries(Object.entries(d.monograph || {}).map(([k, v]) => [k, pick(v)])),
      references: d.references || [],
    };
  }

  if (name === "compare_series") {
    const raw = String(args.seriesOrSku || "").trim();
    const z = args.lang === "zh";
    const seriesBySlug = await getSeriesMap();
    const p = bySku.get(raw.toUpperCase());
    const s = seriesBySlug.get(p ? p.seriesSlug : raw.toLowerCase());
    if (!s) return { error: `No such series: '${raw}'`, seriesSlugs: [...seriesBySlug.keys()] };
    const c = s.chart;
    return {
      seriesSlug: s.slug, name: z ? s.nameZh : s.nameEn, productCount: s.count, url: z ? s.urlZh : s.urlEn,
      products: catalog.products.filter((x) => x.seriesSlug === s.slug).map((x) => ({ sku: x.sku, cas: x.cas, name: z ? x.nameZh : x.nameEn })),
      chart: c ? { title: z ? c.titleZh : c.titleEn, rows: (c.rows || []).filter((r) => bySku.has(String(r.sku).toUpperCase())).map((r) => ({
        sku: r.sku, metal: z ? r.metal : r.metalEn || r.metal, config: z ? r.config : r.configEn || r.config,
        properties: z ? r.propsZh : r.propsEn, applications: z ? r.useZh : r.useEn })) } : null,
      applicationCases: (s.cases || []).map((k) => ({ title: z ? k.titleZh : k.titleEn, mechanism: z ? k.mechanismZh : k.mechanismEn,
        protocol: z ? k.protocolZh : k.protocolEn, skus: (k.skus || []).filter((x) => bySku.has(String(x).toUpperCase())), doi: k.doi || null })),
    };
  }

  if (name === "get_selection_guides") {
    const data = await getGuides();
    const q = String(args.query || "").trim().toLowerCase();
    const z = args.lang === "zh";
    const list = data.guides || [];
    if (!q) {
      return {
        source: DOMAIN,
        count: list.length,
        guides: list.map((g) => ({
          slug: g.slug,
          tag: z ? g.tagZh : g.tagEn,
          title: z ? g.titleZh : g.titleEn,
          summary: z ? g.summaryZh : g.summaryEn,
          skuCount: (g.skus || []).length,
          url: z ? g.urlZh : g.urlEn,
        })),
      };
    }
    const matched = list.filter((g) => {
      const hay = `${g.slug} ${g.tagEn} ${g.tagZh} ${g.titleEn} ${g.titleZh} ${g.summaryEn} ${g.summaryZh} ${(g.skus || []).map((s) => `${s.sku} ${(s.valsEn || []).join(" ")}`).join(" ")}`.toLowerCase();
      return q.split(/\s+/).every((t) => hay.includes(t));
    });
    return {
      source: DOMAIN,
      matchedCount: matched.length,
      guides: matched.slice(0, 5).map((g) => ({
        slug: g.slug,
        title: z ? g.titleZh : g.titleEn,
        summary: z ? g.summaryZh : g.summaryEn,
        url: z ? g.urlZh : g.urlEn,
        skus: (g.skus || []).map((s) => ({ sku: s.sku, values: z ? s.valsZh : s.valsEn, url: z ? s.urlZh : s.urlEn })),
        rules: z ? g.rulesZh : g.rulesEn,
        faqs: (g.faqs || []).map((f) => ({ q: z ? f.qZh : f.qEn, a: z ? f.aZh : f.aEn })),
        refs: g.refs || [],
      })),
    };
  }

  if (name === "build_quote_request") {
    const items = Array.isArray(args.items) ? args.items : [];
    const lines = ["SKU,Name_EN,Name_ZH,CAS,Quantity,Notes,URL"];
    const md = ["| SKU | Product | CAS | Quantity | Notes |", "| --- | --- | --- | --- | --- |"];
    const missing = [];
    for (const it of items) {
      const p = bySku.get(String(it.sku || "").trim().toUpperCase());
      if (!p) { missing.push(String(it.sku || "")); continue; }
      const qty = it.quantity || "TBD";
      const notes = it.notes || "";
      const url = `${DOMAIN}/product/${p.sku}/`;
      const csvEsc = (s) => `"${String(s ?? "").replaceAll('"', '""')}"`;
      lines.push([p.sku, p.nameEn, p.nameZh, p.cas || "", qty, notes, url].map(csvEsc).join(","));
      md.push(`| ${p.sku} | ${p.nameEn} | ${p.cas || "—"} | ${qty} | ${notes || "—"} |`);
    }
    return {
      supplier: "Metalate (Chongqing Qiancan Technology Co., Ltd.)",
      email: "sales@metalate.com",
      phone: "+86-19923400328",
      quotePageUrl: `${DOMAIN}/quote/`,
      csv: lines.join("\n"),
      markdown: md.join("\n"),
      notListed: missing,
    };
  }

  return { error: `Unknown tool: ${name}` };
}

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", async (line) => {
  if (!line.trim()) return;
  let req;
  try {
    req = JSON.parse(line);
  } catch {
    return;
  }
  const { id, method, params } = req;
  try {
    if (method === "initialize") {
      send({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: { name: "metalate-mcp", version: "1.1.0" },
        },
      });
    } else if (method === "notifications/initialized") {
      // no-op
    } else if (method === "tools/list") {
      send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
    } else if (method === "tools/call") {
      const out = await handleToolCall(params?.name, params?.arguments || {});
      send({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(out, null, 2) }] },
      });
    } else if (id !== undefined) {
      send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
    }
  } catch (err) {
    if (id !== undefined) {
      send({ jsonrpc: "2.0", id, error: { code: -32000, message: err.message } });
    }
  }
});
