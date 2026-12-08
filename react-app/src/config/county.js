// Which county this Information app is for. The only per-county settings in
// the app besides src/data/links.js — everything else (menu, county-apps
// strip, feed reader, link tree) is shared across all the *CountyInformation
// apps and swept from TrumbullCountyInformation by
// Statehouse/scripts/sweep-county-information.py.
export const COUNTY = {
  name: "Franklin",
  /** Slug used by the OhioCounties hub and its county-apps.json ("van-wert"). */
  slug: "franklin",
  /** This app's GitHub repository name. */
  repo: "FranklinCountyInformation",
};

/** Hero line label for the auditor's data vendor (Cuyahoga has a Fiscal Officer). */
export const VENDOR_LABEL = "Auditor Data Vendor";
/** Search box hint. */
export const SEARCH_PLACEHOLDER = "Search links, e.g. library, chamber, elections…";

const GH = "https://mikecostarella.github.io";

export const OHIO_COUNTIES_URL = `${GH}/OhioCounties/`;
/** The hub opened on this county's detail dialog (Apps / Media / About). */
export const HUB_COUNTY_URL = `${OHIO_COUNTIES_URL}?county=${COUNTY.slug}`;
export const MY_WEBSITE_URL = `${GH}/MyWebSite/`;
export const GITHUB_REPO_URL = `https://github.com/MikeCostarella/${COUNTY.repo}`;
export const GITHUB_ACTIONS_URL = `${GITHUB_REPO_URL}/actions`;

/**
 * Built-in copy of this county's apps, used until county-apps.json loads and
 * whenever it can't be reached (offline, hub down). Same shape as the feed.
 * The live feed wins when it differs. Snapshot: 2026-12-08.
 */
export const FALLBACK_APPS = [
  { label: "Ambulance Services", kind: "Ambulance Services", href: "https://mikecostarella.github.io/OhioAmbulanceServices/#/county/franklin" },
  { label: "Cannabis Licenses", kind: "Cannabis Licenses", href: "https://mikecostarella.github.io/OhioCannabisLicenses/#/county/franklin" },
  { label: "Corrections", kind: "Corrections", href: "https://mikecostarella.github.io/OhioCorrections/#/county/franklin" },
  { label: "Courts", kind: "Courts", href: "https://mikecostarella.github.io/OhioCourts/#/county/franklin" },
  { label: "Data Centers", kind: "Data Centers", href: "https://mikecostarella.github.io/OhioDataCenters/#/county/franklin" },
  { label: "Elections", kind: "Elections", href: "https://mikecostarella.github.io/OhioElections/#/franklin" },
  { label: "Health Insurers", kind: "Health Insurers", href: "https://mikecostarella.github.io/OhioHealthInsurers/#/county/franklin/view/county" },
  { label: "Hospitals", kind: "Hospitals", href: "https://mikecostarella.github.io/OhioHospitals/#/county/franklin" },
  { label: "Income Tax", kind: "Income Tax", href: "https://mikecostarella.github.io/OhioIncomeTaxes/#/county/franklin" },
  { label: "Information", kind: "Information", href: "https://mikecostarella.github.io/FranklinCountyInformation/" },
  { label: "Jurisdictions", kind: "Jurisdictions", href: "https://mikecostarella.github.io/OhioJurisdictions/#/county/franklin" },
  { label: "Liquor Permits", kind: "Liquor Permits", href: "https://mikecostarella.github.io/OhioLiquorPermits/#/county/franklin" },
  { label: "Parcels Map", kind: "Parcels", href: "https://mikecostarella.github.io/FranklinCountyParcels/" },
  { label: "Public Libraries", kind: "Public Libraries", href: "https://mikecostarella.github.io/OhioLibraries/#/county/franklin" },
  { label: "School Districts", kind: "School Districts", href: "https://mikecostarella.github.io/OhioSchoolDistricts/#/county/franklin" },
  { label: "Schools", kind: "Schools", href: "https://mikecostarella.github.io/OhioSchools/#/county/franklin" },
  { label: "Sports Venues", kind: "Sports Venues", href: "https://mikecostarella.github.io/OhioSportsVenues/#/county/franklin" },
  { label: "State Vendors", kind: "State Vendors", href: "https://mikecostarella.github.io/OhioStateVendors/#/county/franklin/view/county" },
  { label: "Voters", kind: "Voters", href: "https://mikecostarella.github.io/FranklinCountyVoters/" }
];
