// Tripadvisor listing. The rating and the number of reviews are never written
// here: the official Tripadvisor widget shows them, always up to date.

const LOCATION_ID = "34667152";

const LISTING_PATH = `/Attraction_Review-g187147-d${LOCATION_ID}-Reviews-No_Limit_Chauffeur_Paris-Paris_Ile_de_France.html`;

// Tripadvisor site in the visitor's language; the others go to tripadvisor.com.
const DOMAINS = {
  "en-in": "www.tripadvisor.in",
  fr: "www.tripadvisor.fr",
  it: "www.tripadvisor.it",
  es: "www.tripadvisor.es",
  pt: "www.tripadvisor.com.br",
  de: "www.tripadvisor.de",
  nl: "www.tripadvisor.nl",
  ru: "www.tripadvisor.ru",
  ko: "www.tripadvisor.co.kr",
  ja: "www.tripadvisor.jp",
  tr: "www.tripadvisor.com.tr",
};

// Widget languages whose code differs from ours. "zh_CN" returns an empty
// widget, "zh" is simplified Chinese.
const WIDGET_LANGS = { en: "en_US", "en-in": "en_IN" };

export const tripadvisorUrl = (locale) =>
  `https://${DOMAINS[locale] ?? "www.tripadvisor.com"}${LISTING_PATH}`;

// Page of the widget's iframe: Tripadvisor's own embed code, plus a script that
// sends the widget's size to the site once it is displayed.
export const tripadvisorWidgetHtml = (locale) => {
  const type = "cdsratingsonlywide";
  const params = new URLSearchParams({
    wtype: type,
    uniq: "18",
    locationId: LOCATION_ID,
    lang: WIDGET_LANGS[locale] ?? locale,
    border: "true",
    display_version: "2",
  });

  return `<!doctype html><meta charset="utf-8"><base target="_blank">
<style>html{overflow:hidden}body{margin:0;width:max-content}</style>
<div id="TA_${type}18" class="TA_${type}"></div>
<script src="https://www.jscache.com/wejs?${params.toString().replaceAll("&", "&amp;")}"></script>
<script>
let seen = "", sent = "";
// The site asks for the size again if it started listening after it was sent.
addEventListener("message", (event) => {
  if (event.source === parent) sent = "";
});
setInterval(() => {
  const row = document.querySelector(".cdsROW");
  if (!row || !document.querySelector("link[rel=stylesheet]")?.sheet) return;
  const size = row.offsetWidth + "x" + row.offsetHeight;
  if (size === seen && size !== sent) {
    sent = size;
    parent.postMessage({ tripadvisor: { width: row.offsetWidth, height: row.offsetHeight } }, "*");
  }
  seen = size;
}, 200);
</script>`;
};
