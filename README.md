# Shopify sections for a coffee roaster

**Live demo:** https://nichitaob.github.io/shopify-coffee-sections/preview/ (the sections rendered with sample products)

Custom Online Store 2.0 sections for a specialty coffee shop on Shopify, built to drop into Dawn or any
2.0 theme, plus the product catalogue as an import file.

The coffee bags in the preview are drawn; the store uses the roaster's own product photos.

![Sections rendered with sample data](docs/sectiuni.png)

## What's in `theme/`

- **Coffee bundle** (`sections/coffee-bundle.liquid`, `assets/coffee-bundle.{js,css}`): the customer ticks
  three 250 g coffees from a collection and sees the set price with the bundle discount; sold-out coffees
  can't be picked, and once the set is full the rest lock until one is unticked. One click adds all three to
  the cart through the Ajax Cart API, tagged with a hidden `_set` property so the shop can see which items
  were a set. The discount itself is a Shopify automatic discount, so the checkout always agrees with the page.
  Collection, set size and discount text are editable in the theme editor.
- **Roast profile** (`sections/roast-profile.liquid`, product page): roast, acidity and body as five-step
  scales, tasting notes, origin and brew methods, all from product metafields, so the shop fills them in
  the product admin and the page updates.
- **Free delivery progress** (`snippets/free-shipping-bar.liquid`): "add 230 lei more for free delivery",
  with the threshold in theme settings; drop it in the cart drawer or cart page.
- Romanian and English translations in `locales/`.

`products.csv` is the six coffees in Shopify's product import format, metafields included
(Products → Import). Metafield definitions to create first, namespace `custom`: `tasting_notes` and `origin`
(single line text), `roast_level`, `acidity`, `body` (integer), `brew_methods` (list of single line text).

## Checks

```
npm install
npm run check      # Shopify Theme Check (the same rules as `shopify theme check`): 0 offenses
npm run preview    # renders the sections with LiquidJS and sample data → preview/index.html
npm test
```

The preview imitates only the Shopify filters these sections use; the store itself is the real test.

## Putting it in a store

With Shopify CLI on a development store: copy `sections/`, `snippets/` and `assets/` into the theme,
merge the `locales/` keys, `shopify theme dev`, then add the sections in the theme editor.
