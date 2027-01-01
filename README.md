# Metalate Open Specialty Metal Salts & Organometallic Catalog

Machine-readable chemical reference index (**1,084 verified compounds** with CAS, molecular formula, MW, SMILES, InChIKey, and direct technical dossier links) + official **Model Context Protocol (MCP) Server** for AI research agents, chemists, and process engineers.

Maintained by **[Metalate](https://metalate.com)** (Chongqing Qiancan Technology Co., Ltd. / 重庆千璨科技有限公司).

## What Is Included

- **[`data/metalate_catalog_1084.csv`](https://metalate.com/data/metalate_catalog_1084.csv)** / **[`.tsv`](https://metalate.com/data/metalate_catalog_1084.tsv)** / **[`.json`](https://metalate.com/api/catalog.json)** — Full structured dataset of 1,084 specialty metal salts, organometallic catalysts, ALD/CVD precursors, battery electrolyte salts, photoredox/OLED complexes, and metalloporphyrins.
- **[`metalate_pubchem_substances.sdf`](https://metalate.com/data/metalate_pubchem_substances.sdf)** — 1,057 RDKit-validated 2D V2000 molecular structures with PubChem datasource tags.
- **[45 Peer-Reviewed Technical Selection Guides](https://metalate.com/llms-guides.txt)** (also available in bilingual HTML & Markdown at [metalate.com/guides/](https://metalate.com/guides/)):
- [Buchwald Pd G3 vs. Pd G4 Precatalysts: Selection and Switching Guide](https://metalate.com/guides/buchwald-pd-g4/) — [Live Web (EN)](https://metalate.com/guides/buchwald-pd-g4/) | [中文版](https://metalate.com/zh/guides/buchwald-pd-g4/)
- [Volatile Metal ALD/CVD Precursor Selection Guide](https://metalate.com/guides/ald-precursors/) — [Live Web (EN)](https://metalate.com/guides/ald-precursors/) | [中文版](https://metalate.com/zh/guides/ald-precursors/)
- [Specialty Electrolyte Salts & Additives for Sodium-Ion, Multivalent & High-Voltage Batteries](https://metalate.com/guides/battery-salts/) — [Live Web (EN)](https://metalate.com/guides/battery-salts/) | [中文版](https://metalate.com/zh/guides/battery-salts/)
- [Photoredox Catalysts & OLED Emitters: Metal Complexes and Organic Photocatalysts Selection Guide](https://metalate.com/guides/photoredox-oled/) — [Live Web (EN)](https://metalate.com/guides/photoredox-oled/) | [中文版](https://metalate.com/zh/guides/photoredox-oled/)
- [Metalloporphyrins, Phthalocyanines & Subphthalocyanines Selection Guide](https://metalate.com/guides/porphyrin-phthalocyanine/) — [Live Web (EN)](https://metalate.com/guides/porphyrin-phthalocyanine/) | [中文版](https://metalate.com/zh/guides/porphyrin-phthalocyanine/)
- [Grubbs I/II/III, Hoveyda-Grubbs I/II & AquaMet Ruthenium Olefin Metathesis Catalysts Selection Guide](https://metalate.com/guides/olefin-metathesis-ru/) — [Live Web (EN)](https://metalate.com/guides/olefin-metathesis-ru/) | [中文版](https://metalate.com/zh/guides/olefin-metathesis-ru/)
- [Dirhodium(II) Carboxylate & Carboxamidate Catalysts: Selection Guide for Cyclopropanation, C-H Insertion & C-H Amination](https://metalate.com/guides/dirhodium-carboxylates/) — [Live Web (EN)](https://metalate.com/guides/dirhodium-carboxylates/) | [中文版](https://metalate.com/zh/guides/dirhodium-carboxylates/)
- [Gold(I) NHC & Dialkylbiarylphosphine Complexes: Selection Guide for Alkyne/Allene Activation & Silver-Free Catalysis](https://metalate.com/guides/gold-catalysis/) — [Live Web (EN)](https://metalate.com/guides/gold-catalysis/) | [中文版](https://metalate.com/zh/guides/gold-catalysis/)
- [Weakly Coordinating Anion (WCA) Borate Salts & Fluorinated Borane Activators: BArF24, B(C6F5)4 & BCF Selection Guide](https://metalate.com/guides/weakly-coordinating-anions-barf/) — [Live Web (EN)](https://metalate.com/guides/weakly-coordinating-anions-barf/) | [中文版](https://metalate.com/zh/guides/weakly-coordinating-anions-barf/)
- [Water-Tolerant & Anhydrous Metal Triflates (OTf) for Lewis Acid Catalysis: Selection Guide](https://metalate.com/guides/metal-triflates-lewis-acids/) — [Live Web (EN)](https://metalate.com/guides/metal-triflates-lewis-acids/) | [中文版](https://metalate.com/zh/guides/metal-triflates-lewis-acids/)
- [Organic Ammonium Halides & 2D Passivation Salts for Perovskite Photovoltaics and PeLEDs](https://metalate.com/guides/perovskite-organic-halides/) — [Live Web (EN)](https://metalate.com/guides/perovskite-organic-halides/) | [中文版](https://metalate.com/zh/guides/perovskite-organic-halides/)
- [Air-Stable Nickel(0) & Nickel(II) Precatalysts for Cross-Coupling and Metallaphotoredox Catalysis](https://metalate.com/guides/nickel-cross-coupling/) — [Live Web (EN)](https://metalate.com/guides/nickel-cross-coupling/) | [中文版](https://metalate.com/zh/guides/nickel-cross-coupling/)
- [Chiral Salen & Jacobsen Metal Complexes (Co, Mn, Cr) for Asymmetric Epoxidation, HKR & CO2/Epoxide Copolymerization](https://metalate.com/guides/salen-jacobsen-catalysts/) — [Live Web (EN)](https://metalate.com/guides/salen-jacobsen-catalysts/) | [中文版](https://metalate.com/zh/guides/salen-jacobsen-catalysts/)
- [Metal-Organic Frameworks (CALF-20, UiO-66, ZIF-67, MOF-74, MIL-101, KAUST-7) for CO2 Capture, Gas Separation & Catalysis](https://metalate.com/guides/metal-organic-frameworks-mof/) — [Live Web (EN)](https://metalate.com/guides/metal-organic-frameworks-mof/) | [中文版](https://metalate.com/zh/guides/metal-organic-frameworks-mof/)
- [Hydrophobic TFSI/FSI Ionic Liquids & Onium Cationic Photoinitiators / Organic Photoredox Salts](https://metalate.com/guides/ionic-liquids-onium-photoinitiators/) — [Live Web (EN)](https://metalate.com/guides/ionic-liquids-onium-photoinitiators/) | [中文版](https://metalate.com/zh/guides/ionic-liquids-onium-photoinitiators/)
- [NHC-Pd & PEPPSI Precatalysts: Selection Guide for Hindered Cross-Coupling, Fast Activation, and Phosphine-Free Processes](https://metalate.com/guides/nhc-pd-peppsi-catalysts/) — [Live Web (EN)](https://metalate.com/guides/nhc-pd-peppsi-catalysts/) | [中文版](https://metalate.com/zh/guides/nhc-pd-peppsi-catalysts/)
- [Copper(I) NHC, Phosphine & Acetonitrile Catalysts: Selection Guide for Borylation, Hydrosilylation, CuAAC, and Conjugate Reduction](https://metalate.com/guides/copper-nhc-catalysts/) — [Live Web (EN)](https://metalate.com/guides/copper-nhc-catalysts/) | [中文版](https://metalate.com/zh/guides/copper-nhc-catalysts/)
- [Metallocenes & Half-Sandwich (Cp*) Complexes: Selection Guide for Olefin Polymerization, C–H Activation, and Outer-Sphere Redox Benchmarks](https://metalate.com/guides/metallocene-catalysts/) — [Live Web (EN)](https://metalate.com/guides/metallocene-catalysts/) | [中文版](https://metalate.com/zh/guides/metallocene-catalysts/)
- [Precious Metal Salts & Ammine Precursors (Pt, Pd, Ir, Ru, Au): Selection Guide for Supported Catalysts and Electronic Plating](https://metalate.com/guides/precious-metal-salts-pgms/) — [Live Web (EN)](https://metalate.com/guides/precious-metal-salts-pgms/) | [中文版](https://metalate.com/zh/guides/precious-metal-salts-pgms/)
- [COD, NBD & Alkene/Arene Transition Metal Precatalysts (Rh, Ir, Ru, Pd, Pt): Selection and Ligand-Exchange Guide](https://metalate.com/guides/cod-alkene-precatalysts/) — [Live Web (EN)](https://metalate.com/guides/cod-alkene-precatalysts/) | [中文版](https://metalate.com/zh/guides/cod-alkene-precatalysts/)
- [Fluorinated β-Diketonate Precursors (hfac, tfac, fod) for Low-Temperature CVD & Supercritical CO2 Deposition](https://metalate.com/guides/fluorinated-diketonates-cvd/) — [Live Web (EN)](https://metalate.com/guides/fluorinated-diketonates-cvd/) | [中文版](https://metalate.com/zh/guides/fluorinated-diketonates-cvd/)
- [TMHD (thd) Metal Chelates for Functional Oxide MOCVD, Coated Superconductors & Ferroelectric Thin Films](https://metalate.com/guides/thd-chelates-mocvd/) — [Live Web (EN)](https://metalate.com/guides/thd-chelates-mocvd/) | [中文版](https://metalate.com/zh/guides/thd-chelates-mocvd/)
- [Metal Alkoxides & 8-Hydroxyquinolinate Chelates: Sol-Gel Optical Films, Solid-State Electrolytes & OLED Electron Transport](https://metalate.com/guides/metal-alkoxides-solgel/) — [Live Web (EN)](https://metalate.com/guides/metal-alkoxides-solgel/) | [中文版](https://metalate.com/zh/guides/metal-alkoxides-solgel/)
- [Organogermanium & Main-Group (Sn, Bi, Sb, Te) Specialty Precursors and Cross-Coupling Reagents](https://metalate.com/guides/organogermanium-main-group/) — [Live Web (EN)](https://metalate.com/guides/organogermanium-main-group/) | [中文版](https://metalate.com/zh/guides/organogermanium-main-group/)
- [DUV/EUV Photoacid Generators (PAGs) & Halide-Free Electronic Plating Metal Salts Selection Guide](https://metalate.com/guides/photoresist-electronic-plating-salts/) — [Live Web (EN)](https://metalate.com/guides/photoresist-electronic-plating-salts/) | [中文版](https://metalate.com/zh/guides/photoresist-electronic-plating-salts/)
- [Uronium, Aminium & Phosphonium Peptide Coupling Salts: Selection Guide](https://metalate.com/guides/peptide-coupling-reagents/) — [Live Web (EN)](https://metalate.com/guides/peptide-coupling-reagents/) | [中文版](https://metalate.com/zh/guides/peptide-coupling-reagents/)
- [Metallodrugs, PDT Photosensitizers & CO/Heme Signaling Probes: Selection Guide](https://metalate.com/guides/metallodrugs-probes-corms/) — [Live Web (EN)](https://metalate.com/guides/metallodrugs-probes-corms/) | [中文版](https://metalate.com/zh/guides/metallodrugs-probes-corms/)
- [Biochemical Buffers, Chromogenic IVD Substrates & NIR Dye Salts: Selection Guide](https://metalate.com/guides/biochemical-buffers-ivd-dyes/) — [Live Web (EN)](https://metalate.com/guides/biochemical-buffers-ivd-dyes/) | [中文版](https://metalate.com/zh/guides/biochemical-buffers-ivd-dyes/)
- [2,2'-Bipyridine & 1,10-Phenanthroline Metal Complexes: Redox, Electrocatalysis & DSSC Mediators](https://metalate.com/guides/bipy-phen-coordination/) — [Live Web (EN)](https://metalate.com/guides/bipy-phen-coordination/) | [中文版](https://metalate.com/zh/guides/bipy-phen-coordination/)
- [Specialty Quaternary Ammonium Electrolytes, Chiral PTCs & Borohydride Reagent Salts](https://metalate.com/guides/quaternary-ammonium-reagent-salts/) — [Live Web (EN)](https://metalate.com/guides/quaternary-ammonium-reagent-salts/) | [中文版](https://metalate.com/zh/guides/quaternary-ammonium-reagent-salts/)
- [Bench-Stable Precatalysts vs. Glovebox-Required Precursors: Selection & Handling Guide](https://metalate.com/guides/air-sensitive-catalyst-handling/) — [Live Web (EN)](https://metalate.com/guides/air-sensitive-catalyst-handling/) | [中文版](https://metalate.com/zh/guides/air-sensitive-catalyst-handling/)
- [Counterion Engineering Guide: OTf-, TFSI-, PF6-, BF4-, SbF6-, BArF24- & CF3COO-](https://metalate.com/guides/counterion-selection-guide/) — [Live Web (EN)](https://metalate.com/guides/counterion-selection-guide/) | [中文版](https://metalate.com/zh/guides/counterion-selection-guide/)
- [Low-Loading Scale-Up & Trace Metal Control Guide for Pharmaceutical Catalysis](https://metalate.com/guides/low-loading-scaleup-catalysis/) — [Live Web (EN)](https://metalate.com/guides/low-loading-scaleup-catalysis/) | [中文版](https://metalate.com/zh/guides/low-loading-scaleup-catalysis/)
- [Molecular Electrocatalysts for CO2 Reduction (CO2RR) & Artificial Photosynthesis](https://metalate.com/guides/co2-electroreduction-catalysts/) — [Live Web (EN)](https://metalate.com/guides/co2-electroreduction-catalysts/) | [中文版](https://metalate.com/zh/guides/co2-electroreduction-catalysts/)
- [Aqueous-Phase & Biphasic Green Catalysis: Water-Soluble Metal Complexes Guide](https://metalate.com/guides/water-soluble-organometallics/) — [Live Web (EN)](https://metalate.com/guides/water-soluble-organometallics/) | [中文版](https://metalate.com/zh/guides/water-soluble-organometallics/)
- [Silver(I) Halide Scavengers & Oxidants: AgOTf, [Ag(MeCN)4]BF4, AgPF6, AgSbF6, AgNTf2, AgBArF, AgTFA & AgOMs](guides/36-silver-salts-halide-scavengers.md) — [Live Web (EN)](https://metalate.com/guides/silver-salts-halide-scavengers/) | [中文版](https://metalate.com/zh/guides/silver-salts-halide-scavengers/)
- [Metal Acetylacetonates (acac): Selection Guide for Homogeneous Catalysis, CVD/ALD & Polymer Curing](https://metalate.com/guides/metal-acetylacetonates-acac/) — [Live Web (EN)](https://metalate.com/guides/metal-acetylacetonates-acac/) | [中文版](https://metalate.com/zh/guides/metal-acetylacetonates-acac/)
- [Anhydrous Metal Halides & Complex Fluorides: Cross-Coupling, Lewis Acid Catalysis & Solid Electrolytes](https://metalate.com/guides/anhydrous-metal-halides-fluorides/) — [Live Web (EN)](https://metalate.com/guides/anhydrous-metal-halides-fluorides/) | [中文版](https://metalate.com/zh/guides/anhydrous-metal-halides-fluorides/)
- [Metal Carboxylates & Trifluoroacetates (TFA, Acetates, Oxalates & Long-Chain Salts) for C–H Activation & Nanocrystals](https://metalate.com/guides/metal-carboxylates-trifluoroacetates/) — [Live Web (EN)](https://metalate.com/guides/metal-carboxylates-trifluoroacetates/) | [中文版](https://metalate.com/zh/guides/metal-carboxylates-trifluoroacetates/)
- [Specialty Porphyrins, Water-Soluble Macrocycles & Substituted Metalloporphyrins / Corroles Guide](https://metalate.com/guides/specialty-porphyrins-macrocycles/) — [Live Web (EN)](https://metalate.com/guides/specialty-porphyrins-macrocycles/) | [中文版](https://metalate.com/zh/guides/specialty-porphyrins-macrocycles/)
- [Single-Electron Oxidants, Trityl Hydride Abstractors & Electrophilic Activator Salts: Selection Guide](https://metalate.com/guides/carbenium-aminium-redox-salts/) — [Live Web (EN)](https://metalate.com/guides/carbenium-aminium-redox-salts/) | [中文版](https://metalate.com/zh/guides/carbenium-aminium-redox-salts/)
- [Keggin Heteropolyacids, Decatungstates & Inorganic Oxosalts: Guide for Acid Catalysis, Selective Oxidation & Proton Conduction](https://metalate.com/guides/heteropolyacids-oxosalts-catalysts/) — [Live Web (EN)](https://metalate.com/guides/heteropolyacids-oxosalts-catalysts/) | [中文版](https://metalate.com/zh/guides/heteropolyacids-oxosalts-catalysts/)
- [Organic Sulfonates, Sulfinate Radical Precursors & Sulfur-Transfer Salts: Technical Selection Guide](https://metalate.com/guides/organic-sulfinates-fluorinating-salts/) — [Live Web (EN)](https://metalate.com/guides/organic-sulfinates-fluorinating-salts/) | [中文版](https://metalate.com/zh/guides/organic-sulfinates-fluorinating-salts/)
- [Head-to-Head Pd Source Selection Guide: Pd(OPiv)2 & Pd(TFA)2 vs. Pd(PPh3)4, Pd(dppf)Cl2, [Pd(cinnamyl)Cl]2, XPhos Pd G4, PEPPSI-IPr & Na2PdCl4](guides/44-pd-source-comparison-vs-guide.md) — [Live Web (EN)](https://metalate.com/guides/pd-source-comparison-vs-guide/) | [中文版](https://metalate.com/zh/guides/pd-source-comparison-vs-guide/)
- [Head-to-Head Imide Battery Electrolyte Salts: Al Corrosion, Conductivity & Thermal Stability Across LiBETI, LiFTFSI, LiSTFSI, KTFSI, Mg(TFSI)2, Ca(TFSI)2, Ca(FSI)2 & Zn(TFSI)2](https://metalate.com/guides/imide-battery-salts-vs-guide/) — [Live Web (EN)](https://metalate.com/guides/imide-battery-salts-vs-guide/) | [中文版](https://metalate.com/zh/guides/imide-battery-salts-vs-guide/)
- **[`index.mjs`](index.mjs) + [`package.json`](package.json)** — Zero-dependency Node.js **MCP server** (`metalate-mcp`) backed by the live Metalate API (`https://metalate.com/api/catalog.json`), enabling Claude Desktop, Cursor, Windsurf, and custom research agents to look up CAS numbers, metal centers, formulas, and product specs directly.

## Live Machine-Readable Endpoints

| Resource | URL |
| :--- | :--- |
| Open Data & Dataset Hub (CSV/TSV/SDF) | `https://metalate.com/open-data/` |
| Direct CSV Feed (1,084 SKUs) | `https://metalate.com/data/metalate_catalog_1084.csv` |
| Direct 2D SDF Structures (1,057 mols) | `https://metalate.com/data/metalate_pubchem_substances.sdf` |
| Full JSON Catalog (1,084 SKUs) | `https://metalate.com/api/catalog.json` |
| 45 Selection Guides JSON API | `https://metalate.com/api/guides.json` |
| OpenAPI 3.1 Spec | `https://metalate.com/api/openapi.json` |
| Bilingual RSS Feeds | `https://metalate.com/feed.xml` · `https://metalate.com/zh/feed.xml` |
| LLM Context Index | `https://metalate.com/llms.txt` |
| Bilingual Sitemap (2,558 pages) | `https://metalate.com/sitemap.xml` |

## Quickstart: Connect `metalate-mcp` to Claude Desktop / Cursor

```json
{
  "mcpServers": {
    "metalate": {
      "command": "npx",
      "args": ["-y", "github:chemdad403-ctrl/metalate-open-catalog"]
    }
  }
}
```

Or run locally from this repository:

```bash
node index.mjs
```

Available MCP tools:
- `search_compounds` — Filter by CAS number, chemical name, metal element (`Pd`, `Ir`, `Ru`, `Zr`, `Hf`, `Na`, `Pt`, `Au`, etc.), or series.
- `get_compound_by_sku` — Fetch full dossier, SMILES, InChIKey, metal content, and live URLs for any `MT-xxxx` SKU.
- `list_selection_guides` — Retrieve structured technical comparison guides.

## Top Product Series Coverage

| Series | Live SKUs |
| :--- | :---: |
| [Phosphine Complexes](https://metalate.com/series/phosphine-complexes/) | 91 |
| [Metallocenes](https://metalate.com/series/metallocenes/) | 69 |
| [Fluorinated & Rare-Earth β-Diketonates](https://metalate.com/series/fluorinated-diketonates/) | 52 |
| [Alkene, Arene, Carbonyl, Nitrile & dba Precursor Complexes](https://metalate.com/series/alkene-arene-carbonyl/) | 46 |
| [Organotin, Bismuth, Antimony, Selenium & Tellurium Compounds](https://metalate.com/series/main-group-organometallics/) | 39 |
| [Ionic Liquids & Deep Eutectic Solvent Salts](https://metalate.com/series/ionic-liquids/) | 37 |
| [Organogermanium Compounds](https://metalate.com/series/organogermanium/) | 36 |
| [Photocatalytic & Luminescent Complexes (Ir, Ru, Cu)](https://metalate.com/series/photocatalysts-ir-ru-cu/) | 35 |
| [NHC Complexes & Carbene Precursor Salts](https://metalate.com/series/nhc-complexes/) | 34 |
| [Onium Photoinitiators & Latent Curing Accelerators](https://metalate.com/series/onium-photoinitiators/) | 33 |
| [Tetraphenylporphyrin & Pentafluorophenylporphyrin Series](https://metalate.com/series/tpp-porphyrins/) | 31 |
| [Phthalocyanines & Naphthalocyanines](https://metalate.com/series/phthalocyanines/) | 29 |
| [Cyclooctadiene (COD) Complexes](https://metalate.com/series/cod-complexes/) | 28 |
| [Metal Amide & Alkyl Precursors](https://metalate.com/series/metal-amide-alkyl-precursors/) | 27 |
| [Alkoxides & Hydroxyquinolinates](https://metalate.com/series/metal-alkoxides/) | 26 |

*(All 46 series available in [`data/metalate_catalog_1084.csv`](https://metalate.com/data/metalate_catalog_1084.csv) and at [metalate.com/categories/](https://metalate.com/categories/).)*

## Technical Inquiries & Sample Requests

- Website: [https://metalate.com](https://metalate.com) ([中文官网](https://metalate.com/zh/))
- Email: `sales@metalate.com`
- Phone: `+86-19923400328`
- Address: No. 505, Shangmao Middle Road, Changshou District, Chongqing, China

## Docker Quickstart (`metalate-mcp`)

```bash
docker build -t metalate-mcp .
docker run --rm -i metalate-mcp
```

## Verified Organization Identity & Technical Q&A

- **Official Website**: [https://metalate.com](https://metalate.com) ([中文官网](https://metalate.com/zh/))
- **Wikidata Entity**: [Q143422586 — Chongqing Qiancan Technology Co., Ltd. (Metalate)](https://www.wikidata.org/wiki/Q143422586)
- **LinkedIn Company Page**: [https://www.linkedin.com/company/metalate-chem/](https://www.linkedin.com/company/metalate-chem/)
- **Open Data & Machine-Readable Feeds**: [https://metalate.com/open-data/](https://metalate.com/open-data/)
- **Application Technical Q&A Hub**: [https://metalate.com/faq/](https://metalate.com/faq/) (Pd G4, ALD/CVD, Battery Salts, MOFs, Triflates, Nickel, Rare Earths)
- **Manufacturer**: Chongqing Qiancan Technology Co., Ltd. (founded 2018, 60 employees, Changshou District, Chongqing, China; research & industrial use only)
