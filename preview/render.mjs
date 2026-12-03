// Renders the sections with LiquidJS and sample data, so they can be seen without a Shopify store:
//   npm run preview  ->  preview/index.html
// Shopify-only filters and tags are imitated just enough for these sections; the real check is `npm run check`.

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { Liquid } from "liquidjs";

import { bagSvg, coffees } from "./products.mjs";

const theme = fileURLToPath(new URL("../theme/", import.meta.url));
const locale = JSON.parse(readFileSync(new URL("../theme/locales/ro.default.json", import.meta.url), "utf8"));
const css = [];

const engine = new Liquid({ root: [`${theme}sections`, `${theme}snippets`], extname: ".liquid", jsTruthy: false });

// {% schema %} prints nothing; {% stylesheet %} is collected into one <style>
for (const [name, keep] of [["schema", false], ["stylesheet", true], ["javascript", false]]) {
  engine.registerTag(name, {
    parse(_token, remain) {
      this.body = [];
      const stream = this.liquid.parser.parseStream(remain);
      stream.on(`tag:end${name}`, () => stream.stop()).on("template", (t) => this.body.push(t.str ?? t.token?.getText?.() ?? "")).start();
    },
    render() {
      if (keep) css.push(this.body.join(""));
      return "";
    },
  });
}

const money = (cents) => `${(Number(cents) / 100).toFixed(2).replace(".", ",")} lei`;
engine.registerFilter("money", money);
engine.registerFilter("asset_url", (f) => `../theme/assets/${f}`);
engine.registerFilter("stylesheet_tag", (url) => `<link rel="stylesheet" href="${url}">`);
engine.registerFilter("image_url", (img) => img.src);
engine.registerFilter("image_tag", (src, ...args) => {
  const alt = args.find((a) => Array.isArray(a) && a[0] === "alt")?.[1] ?? "";
  return `<img src="${src}" alt="${alt}" loading="lazy" width="400" height="400">`;
});
engine.registerFilter("t", (key, ...args) => {
  let s = key.split(".").reduce((o, k) => o?.[k], locale) ?? key;
  for (const [k, v] of args.filter(Array.isArray)) s = s.replaceAll(`{{ ${k} }}`, v);
  return s;
});

const products = coffees.map((c) => ({
  title: c.title,
  type: "Cafea boabe",
  featured_image: { src: bagSvg(c), alt: `Punga de cafea ${c.title}` },
  selected_or_first_available_variant: { id: coffees.indexOf(c) + 1, price: c.price, available: !c.soldOut },
  metafields: { custom: {
    tasting_notes: c.notes, origin: c.origin, roast_level: { value: c.roast }, acidity: { value: c.acidity },
    body: { value: c.body }, brew_methods: { value: c.brew },
  } },
}));

const page = async () => {
  const bundle = await engine.renderFile("coffee-bundle", {
    shop: { money_format: "{{amount}} lei" },
    section: { settings: { heading: "Alcătuiește-ți setul", text: "Alege trei cafele de 250 g și plătești cu 10% mai puțin.", collection: { products }, bundle_size: 3, discount: 10 } },
  });
  const profile = await engine.renderFile("roast-profile", { product: products[0], section: { settings: { heading: "Cum e la gust" } } });
  const freeShip = await engine.renderFile("free-shipping-bar", { threshold: 600, cart: { item_count: 2, total_price: 37000 } });
  return { bundle, profile, freeShip };
};

const { bundle, profile, freeShip } = await page();
const html = `<!doctype html><html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Boabe: secțiuni Shopify (previzualizare)</title>
<style>
  :root { --color-foreground: 33, 28, 24; --color-background: 250, 247, 242; font-size: 62.5%; }
  body { margin: 0; background: rgb(var(--color-background)); color: rgb(var(--color-foreground)); font: 1.6rem/1.5 "Segoe UI", system-ui, sans-serif; }
  .page-width { max-width: 120rem; margin: 0 auto; padding-inline: 2rem; }
  h2 { font: 400 3.4rem/1.1 Georgia, serif; }
  .button { font: 600 1.5rem system-ui, sans-serif; padding: 1.3rem 2.4rem; border: 0; background: rgb(var(--color-foreground)); color: rgb(var(--color-background)); cursor: pointer; }
  .button:disabled { opacity: .4; cursor: not-allowed; }
  .note { font-size: 1.3rem; color: rgba(var(--color-foreground), .6); padding-block: 2rem; }
  .preview-band { padding-block: 1rem; border-top: 0.1rem solid rgba(var(--color-foreground), .12); }
  ${css.join("\n")}
</style>
<script>
  // stand-in for Shopify's Cart API in the preview
  window.fetch = async (url, opts) => ({ ok: true, json: async () => ({ items: JSON.parse(opts.body).items }) });
</script></head><body>
${bundle}
<div class="preview-band">${profile}</div>
<div class="preview-band page-width" style="max-width:48rem;margin-left:max(2rem,calc((100% - 116rem)/2))"><h2 style="font-size:2.2rem">Coșul (bara de livrare gratuită)</h2>${freeShip}</div>
<p class="note page-width">Previzualizare locală. În magazin, secțiunile se pun din editorul temei.</p>
</body></html>`;
writeFileSync(new URL("index.html", import.meta.url), html);
console.log("preview/index.html written");
