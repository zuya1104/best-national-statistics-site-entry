// Arunika views: one render function per page. Each returns HTML for the
// #page element. Charts come from charts.js, figures from data.js.
// Every figure shown carries its source and reference year.

import {
  META, KPIS, YEARS, POPULATION, GDP_GROWTH, GDP_NOMINAL, INFLATION,
  UNEMPLOYMENT, POVERTY, SECTORS, AGE_GROUPS, TRADE, LABOUR, PROVINCES,
  RELEASES, FACTS,
} from "./data.js";
import { lineChart, barChart, hbarList, pyramid, donut } from "./charts.js";

function sourceLine(source, year) {
  return `<p class="src">Source: ${source} · ${year}</p>`;
}

function kpiCards(kpis) {
  return `<div class="kpis">` + kpis.map((k) => `
    <article class="kpi">
      <h3>${k.label}</h3>
      <p class="kpi-value">${k.value}</p>
      <p class="kpi-sub">${k.change}</p>
      <p class="kpi-src">${k.source} · ${k.year}</p>
    </article>`).join("") + `</div>`;
}

function provinceRows(list) {
  return list.map((p) => {
    const density = Math.round((p.pop * 1000000) / p.area);
    const share = ((p.pop / 281.6) * 100).toFixed(2);
    return `<tr data-province="${p.name}">
      <td><strong>${p.name}</strong></td><td>${p.capital}</td>
      <td class="num">${p.pop.toFixed(2)}</td><td class="num">${share}%</td>
      <td class="num">${p.area.toLocaleString("en-US")}</td><td class="num">${density.toLocaleString("en-US")}</td>
    </tr>`;
  }).join("");
}

function topProvincesTable(n) {
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, n);
  return `<table class="tbl">
    <thead><tr><th>Province</th><th>Capital</th><th class="num">Population (m)</th><th class="num">Share</th><th class="num">Density /km²</th></tr></thead>
    <tbody>${top.map((p) => {
      const density = Math.round((p.pop * 1000000) / p.area);
      return `<tr><td><strong>${p.name}</strong></td><td>${p.capital}</td><td class="num">${p.pop.toFixed(2)}</td><td class="num">${((p.pop / 281.6) * 100).toFixed(1)}%</td><td class="num">${density.toLocaleString("en-US")}</td></tr>`;
    }).join("")}</tbody></table>
    ${sourceLine("BPS provincial estimates", "2024")}`;
}

function releaseList(items) {
  return `<ul class="releases">` + items.map((r) => `
    <li><span class="rel-date">${r.date}</span>
    <span class="rel-title">${r.title}</span>
    <span class="rel-topic">${r.topic}</span></li>`).join("") + `</ul>`;
}

function yearTable(headers, rows, source, year) {
  return `<table class="tbl"><thead><tr>${headers.map((h) => `<th class="${h.num ? "num" : ""}">${h.label}</th>`).join("")}</tr></thead>
  <tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td class="${headers[i].num ? "num" : ""}">${c}</td>`).join("")}</tr>`).join("")}</tbody></table>
  ${sourceLine(source, year)}`;
}

// ---------------------------------------------------------------- overview
export function overview() {
  const popGrowth = POPULATION.map((v, i) => (i === 0 ? 0 : +(((v - POPULATION[i - 1]) / POPULATION[i - 1]) * 100).toFixed(2)));
  return `
  <section class="hero">
    <p class="eyebrow">Badan Pusat Statistik · Statistics Indonesia — independent presentation</p>
    <h1>${META.siteName} <span>— ${META.tagline}</span></h1>
    <p class="lede">The numbers that describe 281.6 million people, 38 provinces and the
    world's 16th-largest economy — every figure sourced, dated and explained.
    Updated ${META.updated}.</p>
    <nav class="quicklinks" aria-label="Sections">
      <a href="#/population">Population</a><a href="#/economy">Economy</a>
      <a href="#/provinces">Provinces</a><a href="#/labour">Labour &amp; prices</a>
      <a href="#/about">Sources &amp; methods</a>
    </nav>
  </section>
  ${kpiCards(KPIS)}
  <div class="grid-2">
    <section class="card">
      <div class="card-head"><h2>Population, 2015–2024</h2>
        <div class="toggle" role="group" aria-label="Population chart measure">
          <button type="button" data-pop-view="total" class="active">Total (m)</button>
          <button type="button" data-pop-view="growth">Annual growth (%)</button>
        </div></div>
      <div id="pop-chart">${lineChart({ years: YEARS, values: POPULATION, label: "Population of Indonesia 2015 to 2024, millions", format: (v) => v.toFixed(1) })}</div>
      <p class="card-note">Mid-year estimates; 2020 is the census count of 270.2 million.</p>
      ${sourceLine("BPS", "2015–2024")}
    </section>
    <section class="card">
      <div class="card-head"><h2>Real GDP growth, % per year</h2></div>
      ${barChart({ years: YEARS, values: GDP_GROWTH, label: "Real GDP growth 2015 to 2024, percent", format: (v) => v.toFixed(2) })}
      <p class="card-note">The 2020 contraction (−2.07%) is the COVID-19 year; growth has held above 5% since 2022.</p>
      ${sourceLine("BPS national accounts", "2015–2024")}
    </section>
  </div>
  <div class="grid-2">
    <section class="card">
      <div class="card-head"><h2>What the economy makes</h2><span class="card-tag">Share of GDP, 2024</span></div>
      ${hbarList(SECTORS.slice(0, 8), { label: "Largest industries by share of GDP, 2024" })}
      <p class="card-note">Manufacturing is the largest single industry at 19.0% of GDP; services together exceed 50%.</p>
      ${sourceLine("BPS", "2024")}
    </section>
    <section class="card">
      <div class="card-head"><h2>Where exports go</h2><span class="card-tag">Share of exports, 2024</span></div>
      <div class="donut-wrap">
        ${donut(TRADE.destinations.slice(0, 6), { label: "Export destinations 2024", centre: "US$ 264.7 bn", centreSub: "exports, 2024" })}
        <ul class="legend">${TRADE.destinations.slice(0, 6).map((d) => `<li><span>${d.country}</span><strong>${d.share}%</strong></li>`).join("")}</ul>
      </div>
      <p class="card-note">Exports US$ 264.7 bn against imports US$ 233.7 bn — a US$ 31.0 bn surplus.</p>
      ${sourceLine("BPS foreign trade statistics", "2024")}
    </section>
  </div>
  <div class="grid-2">
    <section class="card">
      <div class="card-head"><h2>Largest provinces</h2><a class="more" href="#/provinces">All 38 provinces →</a></div>
      ${topProvincesTable(5)}
    </section>
    <section class="card">
      <div class="card-head"><h2>Latest releases</h2><a class="more" href="#/about">Full calendar →</a></div>
      ${releaseList(RELEASES.slice(0, 5))}
      <p class="card-note">Release dates follow the BPS Advance Release Calendar.</p>
    </section>
  </div>
  <section class="card">
    <div class="card-head"><h2>Indonesia at a glance</h2></div>
    <div class="facts">${FACTS.map((f) => `<div class="fact"><h3>${f.label}</h3><p class="fact-value">${f.value}</p><p class="fact-note">${f.note}</p></div>`).join("")}</div>
  </section>`;
}

// ---------------------------------------------------------------- population
export function population() {
  const dep = (((24.4 + 6.7) / 68.9) * 100).toFixed(1);
  return `
  <section class="page-head">
    <p class="eyebrow">People</p>
    <h1>Population</h1>
    <p class="lede">281.6 million people in 2024 — the world's fourth-largest population,
    spread across 17,508 islands. Median age 30.1 years; 58.6% live in towns and cities.</p>
  </section>
  ${kpiCards([
    { label: "Population", value: "281.6 m", change: "+2.9 m on 2023", year: "2024", source: "BPS" },
    { label: "Median age", value: "30.1 yrs", change: "Half the population is younger", year: "2024", source: "BPS" },
    { label: "Urban share", value: "58.6%", change: "of people live in urban areas", year: "2024", source: "BPS" },
    { label: "Dependency ratio", value: dep, change: "dependants per 100 working-age people", year: "2024", source: "BPS, computed" },
  ])}
  <div class="grid-2">
    <section class="card">
      <div class="card-head"><h2>Age pyramid, 2024</h2><span class="card-tag">% of population</span></div>
      ${pyramid(AGE_GROUPS)}
      <p class="card-note">A young population: 24.4% are under 15 and 68.9% are of working age (15–64).</p>
      ${sourceLine("BPS population projections", "2024")}
    </section>
    <section class="card">
      <div class="card-head"><h2>Age groups, 2024</h2></div>
      <table class="tbl"><thead><tr><th>Age</th><th class="num">Male %</th><th class="num">Female %</th><th class="num">All %</th></tr></thead>
      <tbody>${AGE_GROUPS.map((g) => `<tr><td>${g.group}</td><td class="num">${g.male.toFixed(1)}</td><td class="num">${g.female.toFixed(1)}</td><td class="num">${(g.male + g.female).toFixed(1)}</td></tr>`).join("")}</tbody></table>
      ${sourceLine("BPS", "2024")}
    </section>
  </div>
  <section class="card">
    <div class="card-head"><h2>Population, 2015–2024</h2></div>
    ${lineChart({ years: YEARS, values: POPULATION, label: "Population 2015 to 2024, millions", format: (v) => v.toFixed(1) })}
    ${sourceLine("BPS", "2015–2024")}
  </section>
  <section class="card">
    <div class="card-head"><h2>Most populous provinces</h2><a class="more" href="#/provinces">All 38 provinces →</a></div>
    ${topProvincesTable(8)}
  </section>`;
}

// ---------------------------------------------------------------- economy
export function economy() {
  return `
  <section class="page-head">
    <p class="eyebrow">Economy</p>
    <h1>Economy</h1>
    <p class="lede">GDP of Rp 22,139 trillion in 2024 (US$ 1,396 billion), growing 5.03% in real
    terms. Manufacturing leads output; exports of US$ 264.7 billion left a US$ 31.0 billion surplus.</p>
  </section>
  ${kpiCards([
    { label: "GDP (nominal)", value: "Rp 22,139 tn", change: "US$ 1,396 bn", year: "2024", source: "BPS" },
    { label: "Real GDP growth", value: "5.03%", change: "above 5% for a third straight year", year: "2024", source: "BPS" },
    { label: "GDP per capita", value: "US$ 4,960", change: "Rp 78.6 m", year: "2024", source: "BPS" },
    { label: "Trade surplus", value: "US$ 31.0 bn", change: "exports 264.7, imports 233.7", year: "2024", source: "BPS" },
  ])}
  <div class="grid-2">
    <section class="card">
      <div class="card-head"><h2>GDP, nominal, Rp trillion</h2></div>
      ${barChart({ years: YEARS, values: GDP_NOMINAL, label: "Nominal GDP 2015 to 2024, rupiah trillion", format: (v) => v.toLocaleString("en-US"), color: "#0e7c7b" })}
      ${sourceLine("BPS national accounts", "2015–2024")}
    </section>
    <section class="card">
      <div class="card-head"><h2>Real GDP growth, %</h2></div>
      ${barChart({ years: YEARS, values: GDP_GROWTH, label: "Real GDP growth 2015 to 2024, percent", format: (v) => v.toFixed(2) })}
      <p class="card-note">Household consumption is about 54% of GDP; investment (gross fixed capital formation) about 29%.</p>
      ${sourceLine("BPS", "2015–2024")}
    </section>
  </div>
  <div class="grid-2">
    <section class="card">
      <div class="card-head"><h2>Industries by share of GDP</h2><span class="card-tag">2024</span></div>
      ${hbarList(SECTORS, { label: "All industries by share of GDP, 2024", rowHeight: 28 })}
      ${sourceLine("BPS", "2024")}
    </section>
    <section class="card">
      <div class="card-head"><h2>Trade in 2024</h2></div>
      <div class="trade-figures">
        <div><span>Exports</span><strong>US$ 264.7 bn</strong></div>
        <div><span>Imports</span><strong>US$ 233.7 bn</strong></div>
        <div><span>Surplus</span><strong>US$ 31.0 bn</strong></div>
      </div>
      <h3 class="subhead">Top export goods</h3>
      <ul class="legend">${TRADE.topExports.map((t) => `<li><span>${t.good}</span><strong>${t.share}%</strong></li>`).join("")}</ul>
      <h3 class="subhead">Top destinations</h3>
      <ul class="legend">${TRADE.destinations.slice(0, 5).map((d) => `<li><span>${d.country}</span><strong>${d.share}%</strong></li>`).join("")}</ul>
      ${sourceLine("BPS foreign trade statistics", "2024")}
    </section>
  </div>
  <section class="card">
    <div class="card-head"><h2>Inflation, % year-on-year</h2><span class="card-tag">December, CPI</span></div>
    ${lineChart({ years: YEARS, values: INFLATION, label: "Consumer price inflation 2015 to 2024, percent", format: (v) => v.toFixed(2), color: "#d98e04" })}
    <p class="card-note">Inflation eased to 1.57% at the end of 2024, inside Bank Indonesia's 2.5% ± 1% target band. The 2022 spike (5.51%) followed the subsidised-fuel price adjustment.</p>
    ${sourceLine("BPS consumer price index", "2015–2024")}
  </section>`;
}

// ---------------------------------------------------------------- provinces
export function provinces() {
  return `
  <section class="page-head">
    <p class="eyebrow">Geography</p>
    <h1>Provinces</h1>
    <p class="lede">All 38 provinces, from West Java's 49.94 million people to South Papua's
    0.54 million. Search, sort, and select a province to see its figures. Jakarta is the densest
    at about 15,900 people per km²; Central Kalimantan the sparsest at about 18.</p>
  </section>
  <section class="card">
    <div class="prov-tools">
      <label>Search <input id="prov-search" type="search" placeholder="Type a province or capital…" aria-label="Search provinces"></label>
      <label>Sort by
        <select id="prov-sort" aria-label="Sort provinces">
          <option value="pop-desc">Population, largest first</option>
          <option value="pop-asc">Population, smallest first</option>
          <option value="name">Name, A–Z</option>
          <option value="density-desc">Density, highest first</option>
          <option value="area-desc">Area, largest first</option>
        </select>
      </label>
      <p id="prov-count" class="prov-count" aria-live="polite">38 provinces</p>
    </div>
    <div class="tbl-wrap"><table class="tbl" id="prov-table">
      <thead><tr><th>Province</th><th>Capital</th><th class="num">Population (m)</th><th class="num">Share</th><th class="num">Area (km²)</th><th class="num">Density /km²</th></tr></thead>
      <tbody id="prov-body">${provinceRows([...PROVINCES].sort((a, b) => b.pop - a.pop))}</tbody>
    </table></div>
    ${sourceLine("BPS provincial estimates", "2024")}
  </section>
  <section class="card" id="prov-detail">
    <div class="card-head"><h2>Province detail</h2></div>
    <p class="card-note" id="prov-detail-body">Select a row in the table above to see a province's figures here.</p>
  </section>`;
}

// ---------------------------------------------------------------- labour
export function labour() {
  return `
  <section class="page-head">
    <p class="eyebrow">People &amp; prices</p>
    <h1>Labour &amp; prices</h1>
    <p class="lede">A labour force of 152.11 million, an unemployment rate of 4.91% and
    inflation of 1.57% — the cost of living and the jobs market, with ten years of history.</p>
  </section>
  ${kpiCards([
    { label: "Labour force", value: LABOUR.labourForce, change: "participation " + LABOUR.participation, year: "Aug 2024", source: "BPS Sakernas" },
    { label: "Employed", value: LABOUR.employed, change: "informal work " + LABOUR.informalShare + " of jobs", year: "Aug 2024", source: "BPS Sakernas" },
    { label: "Unemployed", value: LABOUR.unemployed, change: "open unemployment rate 4.91%", year: "Aug 2024", source: "BPS Sakernas" },
    { label: "Youth unemployment", value: LABOUR.youthUnemployment, change: "ages 15–24", year: "Aug 2024", source: "BPS Sakernas" },
  ])}
  <div class="grid-2">
    <section class="card">
      <div class="card-head"><h2>Unemployment, %</h2><span class="card-tag">August, open rate</span></div>
      ${lineChart({ years: YEARS, values: UNEMPLOYMENT, label: "Open unemployment rate 2015 to 2024, percent", format: (v) => v.toFixed(2), color: "#c2452d" })}
      <p class="card-note">Unemployment peaked at 7.07% in the pandemic year 2020 and has fallen every year since, to 4.91% in 2024 — the lowest in the series.</p>
      ${sourceLine("BPS Sakernas", "2015–2024")}
    </section>
    <section class="card">
      <div class="card-head"><h2>Poverty rate, %</h2><span class="card-tag">September</span></div>
      ${lineChart({ years: YEARS, values: POVERTY, label: "Poverty rate 2015 to 2024, percent", format: (v) => v.toFixed(2), color: "#0e7c7b" })}
      <p class="card-note">8.57% of people — 24.06 million — lived below the poverty line in September 2024, the lowest rate on record.</p>
      ${sourceLine("BPS", "2015–2024")}
    </section>
  </div>
  <section class="card">
    <div class="card-head"><h2>Ten years of labour &amp; prices</h2></div>
    ${yearTable(
      [{ label: "Year" }, { label: "Unemployment %", num: true }, { label: "Poverty %", num: true }, { label: "Inflation %", num: true }, { label: "GDP growth %", num: true }],
      YEARS.map((y, i) => [String(y), UNEMPLOYMENT[i].toFixed(2), POVERTY[i].toFixed(2), INFLATION[i].toFixed(2), GDP_GROWTH[i].toFixed(2)]),
      "BPS",
      "2015–2024",
    )}
  </section>
  <section class="card">
    <div class="card-head"><h2>Wages &amp; living standards</h2></div>
    <div class="facts">
      <div class="fact"><h3>Average wage</h3><p class="fact-value">Rp 3.07 m / month</p><p class="fact-note">Formal workers, August 2024 (BPS Sakernas)</p></div>
      <div class="fact"><h3>Human Development Index</h3><p class="fact-value">75.02</p><p class="fact-note">High human development, 2024 (BPS)</p></div>
      <div class="fact"><h3>Life expectancy</h3><p class="fact-value">73.9 years</p><p class="fact-note">At birth, 2024 (BPS)</p></div>
      <div class="fact"><h3>Gini ratio</h3><p class="fact-value">0.379</p><p class="fact-note">September 2024 (BPS)</p></div>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- about
export function about() {
  return `
  <section class="page-head">
    <p class="eyebrow">About</p>
    <h1>Sources &amp; methods</h1>
    <p class="lede">Arunika is an independent presentation of Indonesia's official statistics.
    It is not affiliated with BPS — Statistics Indonesia or any government body. Figures are
    rounded for reading; use the linked source for exact values.</p>
  </section>
  <section class="card">
    <div class="card-head"><h2>Where the figures come from</h2></div>
    <ul class="sources">
      <li><strong>BPS — Statistics Indonesia</strong> — population estimates and census, national accounts, consumer prices, Sakernas labour survey, poverty measurement, foreign trade, provincial estimates.</li>
      <li><strong>Bank Indonesia</strong> — inflation target band (2.5% ± 1%) and monetary context.</li>
      <li><strong>Ministry of Environment and Forestry</strong> — forest cover, 2023.</li>
    </ul>
    <p class="card-note">Reference years sit beside every figure. Where a series changes method — for
    example the 2020 census count inside the population series — the page says so. Provincial
    populations are mid-year estimates and may not sum exactly to the national total.</p>
  </section>
  <section class="card">
    <div class="card-head"><h2>Release calendar</h2></div>
    ${releaseList(RELEASES)}
    <p class="card-note">Dates follow the BPS Advance Release Calendar; the next release is the November 2026 CPI on 1 December 2026.</p>
  </section>
  <section class="card">
    <div class="card-head"><h2>How to cite this page</h2></div>
    <p class="card-note">Arunika — Indonesia in Numbers. Figures: BPS — Statistics Indonesia, accessed 28 November 2026.
    Example: “Indonesia's population was 281.6 million in 2024 (BPS).”</p>
    <p class="card-note">This site runs entirely from its own files: no network request, no tracking, no cookies. It works offline once downloaded.</p>
  </section>`;
}

// Route table: hash path -> renderer + page title.
export const ROUTES = {
  "/": { render: overview, title: "Arunika — Indonesia in Numbers" },
  "/population": { render: population, title: "Population — Arunika" },
  "/economy": { render: economy, title: "Economy — Arunika" },
  "/provinces": { render: provinces, title: "Provinces — Arunika" },
  "/labour": { render: labour, title: "Labour & prices — Arunika" },
  "/about": { render: about, title: "Sources & methods — Arunika" },
};

export { provinceRows, POPULATION };
