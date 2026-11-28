// Arunika boot: hash routing, page rendering and the controls that must
// actually work — the population chart toggle, province search, sorting
// and the province detail panel.

import { ROUTES, provinceRows, POPULATION } from "./views.js";
import { YEARS, PROVINCES } from "./data.js";
import { lineChart } from "./charts.js";

const page = document.getElementById("page");
const navLinks = [...document.querySelectorAll(".topnav a")];

function currentRoute() {
  const hash = window.location.hash || "#/";
  const path = hash.slice(1).split("?")[0] || "/";
  return ROUTES[path] ? path : "/";
}

function markNav(path) {
  for (const a of navLinks) {
    const href = a.getAttribute("href") || "";
    if (href === "#" + path) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
}

function render() {
  const path = currentRoute();
  const route = ROUTES[path];
  page.innerHTML = route.render();
  document.title = route.title;
  markNav(path);
  bindPage(path);
  window.scrollTo(0, 0);
}

function bindPage(path) {
  if (path === "/") bindOverview();
  if (path === "/provinces") bindProvinces();
}

// Overview: switch the population chart between total and annual growth.
function bindOverview() {
  const holder = document.getElementById("pop-chart");
  if (!holder) return;
  const buttons = [...document.querySelectorAll("[data-pop-view]")];
  const growth = POPULATION.map((v, i) =>
    i === 0 ? 0 : +(((v - POPULATION[i - 1]) / POPULATION[i - 1]) * 100).toFixed(2),
  );
  for (const b of buttons) {
    b.addEventListener("click", () => {
      for (const x of buttons) x.classList.toggle("active", x === b);
      if (b.dataset.popView === "growth") {
        holder.innerHTML = lineChart({
          years: YEARS, values: growth,
          label: "Annual population growth 2015 to 2024, percent",
          format: (v) => v.toFixed(2),
        });
      } else {
        holder.innerHTML = lineChart({
          years: YEARS, values: POPULATION,
          label: "Population of Indonesia 2015 to 2024, millions",
          format: (v) => v.toFixed(1),
        });
      }
    });
  }
}

// Provinces: live search, five sort orders, click a row for its detail.
function bindProvinces() {
  const search = document.getElementById("prov-search");
  const sort = document.getElementById("prov-sort");
  const body = document.getElementById("prov-body");
  const count = document.getElementById("prov-count");
  const detail = document.getElementById("prov-detail-body");
  if (!search || !sort || !body) return;

  const densityOf = (p) => Math.round((p.pop * 1000000) / p.area);
  const shareOf = (p) => ((p.pop / 281.6) * 100).toFixed(2);

  function apply() {
    const q = search.value.trim().toLowerCase();
    let list = PROVINCES.filter(
      (p) => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q),
    );
    const mode = sort.value;
    if (mode === "pop-desc") list.sort((a, b) => b.pop - a.pop);
    if (mode === "pop-asc") list.sort((a, b) => a.pop - b.pop);
    if (mode === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    if (mode === "density-desc") list.sort((a, b) => densityOf(b) - densityOf(a));
    if (mode === "area-desc") list.sort((a, b) => b.area - a.area);
    body.innerHTML = list.length
      ? provinceRows(list)
      : `<tr><td colspan="6">No province matches “${search.value.trim()}”. Try another name.</td></tr>`;
    count.textContent = list.length === PROVINCES.length
      ? `${list.length} provinces`
      : `${list.length} of ${PROVINCES.length} provinces`;
  }

  function showDetail(name) {
    const p = PROVINCES.find((x) => x.name === name);
    if (!p || !detail) return;
    const density = densityOf(p);
    const jakarta = densityOf(PROVINCES.find((x) => x.name === "Jakarta"));
    const densityNote = p.name === "Jakarta"
      ? "the densest province in Indonesia"
      : `about ${(jakarta / density).toFixed(1)}× less dense than Jakarta`;
    detail.innerHTML = `<strong>${p.name}</strong> — capital ${p.capital}. Population
      <strong>${p.pop.toFixed(2)} million</strong> (${shareOf(p)}% of Indonesia), land area
      <strong>${p.area.toLocaleString("en-US")} km²</strong>, density
      <strong>${density.toLocaleString("en-US")} people per km²</strong> — ${densityNote}. Figures: BPS provincial estimates, 2024.`;
    for (const tr of body.querySelectorAll("tr")) {
      tr.classList.toggle("selected", tr.dataset.province === name);
    }
  }

  search.addEventListener("input", apply);
  sort.addEventListener("change", apply);
  body.addEventListener("click", (ev) => {
    const tr = ev.target.closest("tr[data-province]");
    if (tr) showDetail(tr.dataset.province);
  });
}

window.addEventListener("hashchange", render);
render();
