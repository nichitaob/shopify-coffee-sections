// The demo catalogue, used by the local preview and to write products.csv for Shopify's product import.

export const coffees = [
  { handle: "etiopia-sidamo", title: "Etiopia Sidamo", price: 18500, notes: "Caisă, iasomie, ceai negru", origin: "Etiopia, Sidamo", roast: 2, acidity: 4, body: 2, brew: ["V60", "Chemex", "Aeropress"], colour: "#c9a227" },
  { handle: "columbia-huila", title: "Columbia Huila", price: 16500, notes: "Caramel, măr roșu, nucă", origin: "Columbia, Huila", roast: 3, acidity: 3, body: 3, brew: ["Espresso", "V60"], colour: "#a6452f" },
  { handle: "kenya-aa", title: "Kenya AA", price: 21000, notes: "Coacăză neagră, grepfrut", origin: "Kenya, Nyeri", roast: 2, acidity: 5, body: 3, brew: ["V60", "Aeropress"], colour: "#3f6c51" },
  { handle: "brazilia-santos", title: "Brazilia Santos", price: 15500, notes: "Ciocolată, alune de pădure", origin: "Brazilia, Minas Gerais", roast: 4, acidity: 2, body: 4, brew: ["Espresso", "Moka", "Ibric"], colour: "#6b4a2f" },
  { handle: "guatemala-antigua", title: "Guatemala Antigua", price: 19000, notes: "Cacao, prună, condimente", origin: "Guatemala, Antigua", roast: 3, acidity: 3, body: 4, brew: ["Espresso", "Aeropress"], colour: "#7a2e48" },
  { handle: "decaf-columbia", title: "Columbia Decaf", price: 17500, notes: "Zahăr ars, migdale", origin: "Columbia (fără cofeină, Swiss Water)", roast: 3, acidity: 2, body: 3, brew: ["Espresso", "V60"], colour: "#2f4858", soldOut: true },
];

/** A drawn coffee bag (stand-in until the product photos arrive). */
export function bagSvg(c) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#efe9df"/>
  <path d="M120 70h160l18 290H102z" fill="#cdb48f"/><path d="M120 70h160l-6 22H126z" fill="#b89c74"/>
  <rect x="140" y="150" width="120" height="150" fill="${c.colour}"/>
  <text x="200" y="205" font-family="Georgia, serif" font-size="22" fill="#fff" text-anchor="middle">${c.title.split(" ")[0]}</text>
  <text x="200" y="232" font-family="Georgia, serif" font-size="15" fill="#fff" text-anchor="middle" opacity=".85">${c.title.split(" ").slice(1).join(" ")}</text>
  <text x="200" y="280" font-family="system-ui, sans-serif" font-size="12" fill="#fff" text-anchor="middle" letter-spacing="2">250 G · BOABE</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
