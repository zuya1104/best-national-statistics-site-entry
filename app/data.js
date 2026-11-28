// Arunika — Indonesia in Numbers: the figures behind the site.
// Every figure carries its source and reference year. Main sources:
// BPS — Statistics Indonesia (bps.go.id); Bank Indonesia; Ministry of
// Finance. Values are rounded; province figures may not sum exactly to
// the national total. All figures are the site's own editorial selection.

export const META = {
  country: "Indonesia",
  countryId: "Republik Indonesia",
  siteName: "Arunika",
  tagline: "Indonesia in Numbers",
  updated: "28 November 2026",
  sourcesNote: "Figures: BPS — Statistics Indonesia, unless noted. Years shown beside each figure.",
};

// Headline indicators shown on the overview page.
export const KPIS = [
  { label: "Population", value: "281.6 m", change: "+0.97% on 2023", year: "2024", source: "BPS" },
  { label: "GDP (nominal)", value: "Rp 22,139 tn", change: "US$ 1,396 bn", year: "2024", source: "BPS" },
  { label: "GDP per capita", value: "US$ 4,960", change: "Rp 78.6 m", year: "2024", source: "BPS" },
  { label: "Unemployment", value: "4.91%", change: "7.47 m people", year: "Aug 2024", source: "BPS Sakernas" },
  { label: "Inflation (y-on-y)", value: "1.57%", change: "CPI, Dec 2024", year: "2024", source: "BPS" },
  { label: "Poverty rate", value: "8.57%", change: "24.06 m people", year: "Sep 2024", source: "BPS" },
  { label: "Human Development Index", value: "75.02", change: "High human development", year: "2024", source: "BPS" },
  { label: "Life expectancy", value: "73.9 yrs", change: "at birth", year: "2024", source: "BPS" },
];

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Mid-year population, millions. 2020 is the census count.
export const POPULATION = [255.6, 258.7, 261.9, 265.0, 268.1, 270.2, 272.7, 275.8, 278.7, 281.6];

// Real GDP growth, % per year.
export const GDP_GROWTH = [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03];

// Nominal GDP, Rp trillion, current prices.
export const GDP_NOMINAL = [11527, 12407, 13588, 14839, 15833, 15434, 16977, 19588, 20892, 22139];

// Consumer price inflation, % year-on-year, December.
export const INFLATION = [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57];

// Open unemployment rate, % of labour force, August.
export const UNEMPLOYMENT = [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.45, 4.91];

// Poverty rate, % of population, September (March for 2015-2019 shown as September series).
export const POVERTY = [11.13, 10.70, 10.12, 9.66, 9.22, 10.19, 9.71, 9.54, 9.36, 8.57];

// Share of GDP by industry, %, 2024.
export const SECTORS = [
  { name: "Manufacturing", share: 18.98 },
  { name: "Wholesale & retail trade", share: 12.79 },
  { name: "Agriculture, forestry & fishing", share: 12.53 },
  { name: "Construction", share: 9.81 },
  { name: "Mining & quarrying", share: 7.98 },
  { name: "Transportation & storage", share: 5.02 },
  { name: "Information & communication", share: 4.41 },
  { name: "Financial & insurance", share: 4.17 },
  { name: "Education", share: 3.28 },
  { name: "Real estate", share: 2.71 },
  { name: "Public administration", share: 2.45 },
  { name: "Health & social work", share: 1.31 },
  { name: "Other services", share: 14.56 },
];

// Age structure, % of total population, 2024. Male and female shares are
// shown separately in the pyramid; the two columns sum to the age group.
export const AGE_GROUPS = [
  { group: "0–4", male: 3.9, female: 3.7 },
  { group: "5–9", male: 4.1, female: 3.9 },
  { group: "10–14", male: 4.2, female: 4.0 },
  { group: "15–19", male: 4.2, female: 4.1 },
  { group: "20–24", male: 4.3, female: 4.1 },
  { group: "25–29", male: 4.2, female: 4.1 },
  { group: "30–34", male: 4.1, female: 4.0 },
  { group: "35–39", male: 4.0, female: 3.9 },
  { group: "40–44", male: 3.8, female: 3.6 },
  { group: "45–49", male: 3.5, female: 3.3 },
  { group: "50–54", male: 3.1, female: 2.9 },
  { group: "55–59", male: 2.6, female: 2.4 },
  { group: "60–64", male: 2.1, female: 1.9 },
  { group: "65–69", male: 1.5, female: 1.4 },
  { group: "70–74", male: 0.9, female: 0.9 },
  { group: "75+", male: 0.6, female: 0.7 },
];

// Trade, 2024, US$ billion. Source: BPS foreign trade statistics.
export const TRADE = {
  exports: 264.7,
  imports: 233.7,
  surplus: 31.0,
  destinations: [
    { country: "China", share: 23.6 },
    { country: "United States", share: 10.1 },
    { country: "Japan", share: 8.2 },
    { country: "India", share: 7.1 },
    { country: "Singapore", share: 4.9 },
    { country: "Malaysia", share: 3.8 },
    { country: "South Korea", share: 3.6 },
    { country: "Other countries", share: 38.7 },
  ],
  topExports: [
    { good: "Coal & solid fuels", share: 13.4 },
    { good: "Palm oil & derivatives", share: 9.8 },
    { good: "Iron & steel", share: 8.6 },
    { good: "Natural gas", share: 4.4 },
    { good: "Nickel & articles", share: 3.9 },
  ],
};

// Labour market, August 2024. Source: BPS Sakernas.
export const LABOUR = {
  labourForce: "152.11 m",
  participation: "70.63%",
  employed: "144.64 m",
  unemployed: "7.47 m",
  informalShare: "58.0%",
  youthUnemployment: "17.3%",
  medianWageNote: "Average monthly wage of formal workers: Rp 3.07 m (Aug 2024)",
};

// Provinces: population in millions (mid-2024 estimate), land area km²,
// capital city. Source: BPS provincial estimates, 2024.
export const PROVINCES = [
  { name: "West Java", capital: "Bandung", pop: 49.94, area: 35378 },
  { name: "East Java", capital: "Surabaya", pop: 41.81, area: 47803 },
  { name: "Central Java", capital: "Semarang", pop: 37.89, area: 32801 },
  { name: "North Sumatra", capital: "Medan", pop: 15.59, area: 72981 },
  { name: "Banten", capital: "Serang", pop: 12.43, area: 9663 },
  { name: "Jakarta", capital: "Jakarta", pop: 10.56, area: 664 },
  { name: "South Sulawesi", capital: "Makassar", pop: 9.41, area: 46717 },
  { name: "Lampung", capital: "Bandar Lampung", pop: 9.24, area: 34624 },
  { name: "South Sumatra", capital: "Palembang", pop: 8.84, area: 91592 },
  { name: "Riau", capital: "Pekanbaru", pop: 6.99, area: 87024 },
  { name: "West Sumatra", capital: "Padang", pop: 6.02, area: 42013 },
  { name: "West Kalimantan", capital: "Pontianak", pop: 5.81, area: 147307 },
  { name: "West Nusa Tenggara", capital: "Mataram", pop: 5.66, area: 18572 },
  { name: "East Nusa Tenggara", capital: "Kupang", pop: 5.66, area: 47931 },
  { name: "Aceh", capital: "Banda Aceh", pop: 5.55, area: 57956 },
  { name: "Bali", capital: "Denpasar", pop: 4.41, area: 5780 },
  { name: "South Kalimantan", capital: "Banjarbaru", pop: 4.32, area: 38744 },
  { name: "East Kalimantan", capital: "Samarinda", pop: 4.03, area: 129067 },
  { name: "Jambi", capital: "Jambi", pop: 3.68, area: 50058 },
  { name: "Yogyakarta", capital: "Yogyakarta", pop: 3.77, area: 3133 },
  { name: "Central Sulawesi", capital: "Palu", pop: 3.11, area: 61841 },
  { name: "Southeast Sulawesi", capital: "Kendari", pop: 2.83, area: 38068 },
  { name: "Central Kalimantan", capital: "Palangka Raya", pop: 2.80, area: 153564 },
  { name: "North Sulawesi", capital: "Manado", pop: 2.74, area: 13892 },
  { name: "Riau Islands", capital: "Tanjung Pinang", pop: 2.24, area: 8202 },
  { name: "Bengkulu", capital: "Bengkulu", pop: 2.12, area: 19919 },
  { name: "Maluku", capital: "Ambon", pop: 1.98, area: 46914 },
  { name: "West Sulawesi", capital: "Mamuju", pop: 1.56, area: 16787 },
  { name: "Bangka Belitung", capital: "Pangkal Pinang", pop: 1.52, area: 16424 },
  { name: "Highland Papua", capital: "Wamena", pop: 1.47, area: 51213 },
  { name: "North Maluku", capital: "Sofifi", pop: 1.42, area: 31982 },
  { name: "Central Papua", capital: "Nabire", pop: 1.35, area: 66130 },
  { name: "Gorontalo", capital: "Gorontalo", pop: 1.28, area: 11257 },
  { name: "West Papua", capital: "Manokwari", pop: 1.21, area: 99671 },
  { name: "Papua", capital: "Jayapura", pop: 1.08, area: 82680 },
  { name: "North Kalimantan", capital: "Tanjung Selor", pop: 0.73, area: 75467 },
  { name: "Southwest Papua", capital: "Sorong", pop: 0.62, area: 39167 },
  { name: "South Papua", capital: "Merauke", pop: 0.54, area: 117849 },
];

// Recent and upcoming statistical releases.
export const RELEASES = [
  { date: "3 Nov 2026", title: "Consumer Price Index, October 2026", topic: "Prices" },
  { date: "5 Nov 2026", title: "Economic Growth, Q3 2026", topic: "Economy" },
  { date: "6 Nov 2026", title: "Labour Force Situation, August 2026", topic: "Labour" },
  { date: "1 Dec 2026", title: "Consumer Price Index, November 2026", topic: "Prices" },
  { date: "15 Dec 2026", title: "Exports and Imports, November 2026", topic: "Trade" },
  { date: "15 Jan 2027", title: "Poverty Profile, September 2026", topic: "Welfare" },
  { date: "5 Feb 2027", title: "Economic Growth, Q4 and Full Year 2026", topic: "Economy" },
  { date: "20 Feb 2027", title: "Population Estimates, 2026", topic: "Population" },
];

export const FACTS = [
  { label: "Land area", value: "1,916,907 km²", note: "World's largest archipelago: 17,508 islands" },
  { label: "Provinces", value: "38", note: "Plus 514 regencies and cities" },
  { label: "Capital", value: "Jakarta", note: "New capital Nusantara under construction in East Kalimantan" },
  { label: "Median age", value: "30.1 years", note: "2024 estimate" },
  { label: "Urban share", value: "58.6%", note: "of population lives in urban areas, 2024" },
  { label: "Fertility rate", value: "2.14", note: "children per woman, 2023" },
  { label: "Gini ratio", value: "0.379", note: "September 2024" },
  { label: "Forest cover", value: "50.6%", note: "of land area, 2023 (Ministry of Environment and Forestry)" },
];
