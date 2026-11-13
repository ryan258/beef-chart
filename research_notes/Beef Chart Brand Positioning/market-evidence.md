# Beef Chart market evidence

Evidence checked November 12, 2026. Local source observations refer to the current working checkout at Git HEAD `bb2f2c6` with local five-guide and comparison additions. Public pages were inspected as examples of existing alternatives and source semantics. Traffic, market share, usage, adoption, commercial demand, and trademark status were outside this evidence set.

## What can the current atlas credibly promise?

### Takeaway

The source supports a bilingual culinary field guide to five animal guides for Argentina and the U.S. The durable user task is taking a recipe or counter term, finding the relevant cut or closest comparison, seeing its region, and knowing what to ask or how to cook it. Dated retail price context is a second task.

### Cited findings

- La Vaca gives users paired Argentine cut and U.S. primal diagrams, 24 illustrated cut records, bilingual alias search, a directory, note and link copying, optional last-cut resume, and documented name/trim/bone qualifications. The relationship table identifies vacío ↔ flank as partial overlap. The readme records an October 16, 2026 release scoped to the local personal-reference workflow. [Product README](../../README.md) [Cut guide](../../docs/cuts-guide.md) [La Vaca source](../../index.html)
- The same checkout has four additional bilingual guide routes for El Cerdo, El Pato, El Pollo, and El Cordero, with labeled anatomy, buying and cooking notes, source references and price states. The navigation uses “The Cow, Two Ways” on the beef page and “Cut Atlas” / “Atlas de cortes” on sibling pages. A Beef Chart repo name, a beef feature title and a wider atlas descriptor currently share identity duties. [Beef source](../../index.html) [Animal guide source](../../animals.html) [Animal guide copy and behavior](../../assets/animals.js) [Price tools](../../compare.html)
- The generated comparison payload contains 82 records across five guides, broken down as 24 beef, 16 pork, 12 duck, 16 chicken, and 14 lamb. Seventy-nine have a stored record on both sides, including estimates and retained references. Argentine duck illustrates the distinction well: 12 slots contain two rows marked observed, one reference and nine estimates. This is a count of what the local generated payload represents. Underlying provider observations, stock and anatomical accuracy were not audited. [Comparison data](../../data/atlas-compare.js) [Animal guide sources](../../assets/duck-data.js)
- Local price views include a relative-price ladder, an asado basket, a budget shortlist and a price history view. The history model and UI preserve source and product form, and the inputs are stored, mixed source observations rather than live shopping results. The current checkout's additions supersede the October 14 review's historical statement that any history was missing. The presence of history still establishes only this limited consumer-reference use. [Price tools](../../compare.html) [Comparison behavior](../../assets/compare.js) [History data](../../data/atlas-history.json) [October 14 readiness review](../../reports/Beef%20professional%20readiness%20review.md)
- The repository distinguishes individual advertised features, published averages, retailer observations, estimates and retained references. BLS explains that changes in average prices can reflect sampling and quality differences. USDA AMS describes its grocery survey as advertised weekly retail prices gathered largely from retailer websites. IPCVA has a date-filtered retail consumer-price form and separate monthly reports. INDEC publishes average prices for subsets by region and GBA. These distinct data-generating processes persist even after converting currencies and units. [Project pipeline](../../docs/data-pipeline.md) [BLS](https://www.bls.gov/cpi/factsheets/average-prices.htm) [USDA AMS](https://www.ams.usda.gov/market-news/grocerystore) [IPCVA consumer prices](https://ipcva.agrositio.com/estadisticas/vista_precios_consumidor2.php) [IPCVA reports](https://ipcva.agrositio.com/estadisticas.php) [INDEC](https://www.indec.gob.ar/Nivel4/Tema/3/5/31)
- The design already has an editorial field-guide layout, vintage halftone imagery, cut-paper SVG maps, paper/ink/oxblood/slate palette, Playfair Display, Inter and Oswald. Repo documentation records named controls, chart tables, focus and motion provisions and a prior bounded Chromium audit. It also records that full conformance, assistive-technology and field acceptance are open, and that the repo lacks a tracked license and completed asset/data rights manifest. [Design and license](../../README.md#design) [Artwork records](../../docs/artwork-prompts.md) [October 14 readiness review](../../reports/Beef%20professional%20readiness%20review.md)
- Historical reviews date to October 9 (market), October 12 (comprehensive), and October 14 (readiness). Their retail-vs-procurement and reference-vs-certification distinctions remain useful. Their then-current defects, feature counts, or stored price dates cannot be used as current facts without rechecking. [Status and records](../../README.md#status-and-records)

### Inferences

- The first-screen story should use one real confusion people can solve, such as a recipe that says vacío and a shop that labels a cut flank steak. Put the qualifier and practical counter question beside the names.
- Lead with “bilingual meat-cut atlas for Argentina and the United States.” Prioritize cross-market cooks and shoppers. Culinary teachers, butchers serving bilingual customers, recipe writers and specialty retailers are secondary collaborators or readers.
- Treat the five animal guides as one product architecture. “The Cow, Two Ways” fits the beef feature. A broader master brand can carry duck, pork, chicken, lamb, and the price tools. Distinguish evidence types wherever an asset contains numbers, including social snippets and comparative charts.
- Preserve owner effort by building the campaign around evergreen cut guides, reusable asset templates and existing cut URLs. Dated prices can be occasional context. A brand centered on a news cadence would depend on ongoing refreshes and review.

### Gaps

- No field validation for whether two market labels, the trim note and the cooking cue help a real person identify or request a cut.
- No current production URL or operating cadence verified. The local multi-species source and comparison payload are not a production or adoption receipt.
- No independent expert review of all five cut rosters or asset/data rights clearance. No verified claims about universal accessibility, authoritative fabrication or current store availability.

## What alternatives set expectations and where is there room?

### Takeaway

Current alternatives already cover translations, maps, retail context, buying calculators, and specifications in different combinations. The strongest positioning is the specific Argentina–U.S. decision journey, with local vocabulary, diagrams and source-qualified retail context as supporting proof.

### Cited findings

| Alternative | Observed offer | Overlap and implication |
| --- | --- | --- |
| Atlas de Cortes (Chile) | Guides for beef, pork and chicken, country names for Chile, Argentina, Spain and Mexico, cooking guidance, comparable cuts, and planning by portions and budget. It labels its prices as references in CLP and USD. [Atlas de Cortes](https://atlasdecortes.cl/) | Direct name and category overlap for the current Spanish title. Planning and prices are already part of a neighboring product. Its stated country list makes the deliberate U.S. crosswalk and Argentine/U.S. editorial voices more meaningful differentiation. |
| VACA.AR | Its November 8, 2026 Argentine beef map article covers the Argentine layout and changes across national systems. Its guide to ordering cuts abroad gives country-specific butcher instructions, approximate-equivalence qualifications and USDA IMPS IDs. [Beef map](https://vaca.ar/cortes/mapa-de-la-res) [Ordering abroad](https://vaca.ar/cortes/como-pedir-cortes-argentinos-en-el-exterior) | Strong alternative on the first beef lookup. Clear explanation of gaps and sources is a standard here. The wider five-guide editorial journey is a defensible differentiator for the observed pages. |
| Carnilandia | Interactive term converter and country table across ten markets including Argentina and the United States, with beef, pork, and lamb filters and linked cut cards. [Converter](https://carnilandia.com/conversor-cortes-de-carne/) | Strong at lookup breadth. Compete on the explanation and action someone can take after the lookup. |
| The Argentine Asado | English-facing Argentine cut chart and an FAQ about what to ask for in the U.S. [Cut chart](https://theargentineasado.com/blog/argentine-beef-cuts-chart/) | Overlaps with an English-language, Argentina-first cut search. An evergreen card can demonstrate something tangible such as ordering specification, local name and the qualified relationship. |
| Tool·Lifes Meat Atlas | Its Spanish page lists interactive diagrams and selected cut details for beef, pork, lamb, chicken, offal and tuna, plus cookery content. [Atlas de la Carne](https://tool-lifes.com/meat/es/) | Multi-animal maps and multilingual editorial reference already exist. Geographic specificity and decision clarity matter more than claiming novelty in interaction. |
| Beef. It’s What’s for Dinner. | U.S. primal map and consumer cut collections by cooking method, plus foodservice guides, videos and English/Spanish charts with IMPS/NAMP numbers and order specifications. [Consumer cuts](https://www.beefitswhatsfordinner.com/cuts) [Foodservice guide](https://www.beefitswhatsfordinner.com/food-professionals/foodservice) [Cut chart specifications](https://www.beefitswhatsfordinner.com/food-professionals/foodservice/beef-cuts-chart-for-foodservice) | Benchmark for U.S. education and visual aids. Published product specs establish a different standard for procurement. |
| USMEF, IPCVA and USDA AMS | USMEF offers international beef and pork nomenclature and exporter resources. IPCVA publishes links to Argentine nomenclature and retail price tools. USDA AMS maintains voluntary purchasing specs used by institutions and foodservice. [USMEF](https://usmef.org/export-resources/meat-cut-information) [IPCVA](https://ipcva.agrositio.com/) [USDA IMPS](https://www.ams.usda.gov/grades-standards/imps) | Strong primary references for export, taxonomy and product specification. Cite and contextualize their work in the atlas. The existing product's dossiers and stored price comparisons support orientation and teaching examples. |
| Steakakademie | German grilling site labels its beef and pork catalog “Cut-Atlas.” [Cut-Atlas](https://steakakademie.de/cuts) | Additional observed naming overlap. Useful evidence for finding a distinctive masthead or qualifier. |

### Inferences

- The defensible phrase is “a bilingual field guide to the cuts you’ll see at Argentine and U.S. butcher counters.” It describes the intended use. Reserve “dated retail prices where available” for a second line and “comparisons show how closely cuts match” for the proof.
- A two-part public identity can carry a distinctive masthead and use the generic category as a plain-language descriptor. Keep Beef Chart as repository provenance and the existing title as a beef chapter if the owner approves a new umbrella.
- Use a single accessible counter card or linked guide as the first asset in acquisition. Example search intents include “vacío vs flank steak,” “how to ask for asado de tira in English” and “bondiola vs pork collar.” These are candidate intents, with search volume and rank unknown.

### Gaps

- This is a bounded feature scan, with no exhaustive competitor inventory, direct traffic data, search volume or comparison usability sessions.
- Nearby names are observed uses only. Registrability, name availability in relevant jurisdictions, domains and handles are unverified.
- Professional adoption or willingness to pay was not measured. Keep practitioner review, educational trials, and any commercial decision as distinct follow-up evidence.

## What belongs in the SWOT and what should the owner test?

### Takeaway

The near-term opportunity is a useful, durable, cross-border reference with distinctive editorial craft. The main threats are generic naming, established substitutes, and overstating what a cut name or price observation establishes.

### Cited findings

| SWOT | Evidence-backed observations |
| --- | --- |
| Strengths · internal | (1) Bilingual search, explicit cut/region relationships and illustrated dossiers give several ways to identify a cut. (2) Established editorial style and native voices carry the practical use beyond a translation list. (3) Five guide subjects support a varied editorial program. (4) Dated price provenance and qualified uncertainty can build confidence when surfaced in context. [Readme](../../README.md) [Animal guide](../../assets/animals.js) [Price tools](../../compare.html) |
| Weaknesses · internal | (1) Beef Chart, The Cow, Two Ways and Cut Atlas each serve as a masthead somewhere. (2) Coverage quality differs by species and source even when both sides display a value. (3) Public deployment, a rights manifest, five-guide field acceptance and full accessibility evidence remain unverified. (4) Ongoing price collection/qualification can put pressure on a personal workflow. [Current entry points](../../index.html) [Sibling guide](../../animals.html) [Working dataset](../../data/atlas-compare.js) [Readme and license](../../README.md#license) |
| Opportunities · external, hypotheses | (1) Own recurring Argentina/U.S. lookup and buying questions that country converters answer tersely. (2) Give teachers and bilingual counters a shareable card that combines cut names, region, trim question and QR or cut URL. (3) Use the five species to build repeatable cut-led posts. (4) Bring in native-language culinary reviewers and test the copy in real kitchen or counter tasks. [Nearby solutions](https://carnilandia.com/conversor-cortes-de-carne/) [Ordering abroad](https://vaca.ar/cortes/como-pedir-cortes-argentinos-en-el-exterior) [Current cut-link behavior](../../README.md#getting-started) |
| Threats · external | (1) Established free authorities and newer interactive sites already cover much of the category. (2) Name overlap increases discoverability and attribution confusion. (3) Provider cadence, source selection, local availability and denomination changes can leave a static reference stale or easy to misquote. (4) Downstream copy can strip market, period and estimate qualifiers. [Atlas de Cortes](https://atlasdecortes.cl/) [USMEF](https://usmef.org/export-resources/meat-cut-information) [BLS comparison methodology](https://www.bls.gov/cpi/factsheets/average-prices.htm) [USDA AMS](https://www.ams.usda.gov/market-news/grocerystore) |

### Inferences

1. First, lead with an everyday cross-border cut lookup and qualified trim question. Position the price comparison as a deliberate second layer. Use the scope line “Five animal guides · Argentina and the United States.”
2. Then, exercise two mirrored reader tasks with a few Argentine Spanish and U.S. English users. Give them a recipe name and ask them to find the card, say what they would request at the counter, and explain one important caveat. Give them a price example and ask whether they can identify the observation date, whether it is a survey/feature/estimate, and whether it establishes today's shop price. Use task outcomes and recurring confusion to revise the guide and creative.
3. Before public promotion, confirm the approved masthead/descriptor, the specific served URL and working cut links, and the rights/provenance of the assets and data used in that promotion. For price-led collateral, read the current source receipt, form, location, date, native unit and estimate status immediately before release.
4. Start with one evergreen launch post or share card and one concise bilingual counter guide. Track successful lookups, usable copied links/notes and understood price qualifications during review. Channel reach is secondary to evidence that the first task works. Do not require analytics infrastructure for an initial owner-run pilot.
5. Keep packaging of method demos and educator handouts as a future evidence lane. USDA IMPS and IPCVA technical references can serve as links for exact technical specs. Food-safety copy should use applicable authoritative guidance and a thermometer. [USDA IMPS](https://www.ams.usda.gov/grades-standards/imps) [FoodSafety.gov minimum internal temperatures](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures)

### Gaps

- No experiment has established brand recall, naming preference, behavior completion, repeat use, channel fit or audience size. The SWOT opportunities are proposed experiments.
- Product maintenance capacity, future publication scope, and any business model belong to the owner. No commercial terms, paid provider or external campaign were assumed.
