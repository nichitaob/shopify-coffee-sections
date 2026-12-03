// Writes products.csv in Shopify's product import format (Products → Import), metafields included.
//   node preview/write-csv.mjs
import { writeFileSync } from "node:fs";

import { coffees } from "./products.mjs";

const header = [
  "Handle", "Title", "Body (HTML)", "Vendor", "Type", "Tags", "Published", "Option1 Name", "Option1 Value",
  "Variant SKU", "Variant Grams", "Variant Inventory Tracker", "Variant Inventory Qty", "Variant Inventory Policy",
  "Variant Fulfillment Service", "Variant Price", "Variant Requires Shipping", "Variant Taxable", "Status",
  "Tasting notes (product.metafields.custom.tasting_notes)", "Origin (product.metafields.custom.origin)",
  "Roast level (product.metafields.custom.roast_level)", "Acidity (product.metafields.custom.acidity)",
  "Body (product.metafields.custom.body)", "Brew methods (product.metafields.custom.brew_methods)",
];

const cell = (v) => {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const rows = coffees.map((c) => [
  c.handle, c.title, `<p>${c.notes}. ${c.origin}.</p>`, "Prăjitoria Boabe", "Cafea boabe", "250 g, boabe", "TRUE",
  "Greutate", "250 g", `BOABE-${c.handle.toUpperCase()}`, 250, "shopify", c.soldOut ? 0 : 40, "deny", "manual",
  (c.price / 100).toFixed(2), "TRUE", "TRUE", "active",
  c.notes, c.origin, c.roast, c.acidity, c.body, JSON.stringify(c.brew),
]);

writeFileSync(new URL("../products.csv", import.meta.url), [header, ...rows].map((r) => r.map(cell).join(",")).join("\n") + "\n");
console.log(`products.csv: ${rows.length} products`);
