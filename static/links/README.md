# /links/ — "The Private Vault" link-in-bio page (Paycheck Planner Co.)

Live: https://alyammahiaysha96-dev.github.io/links/

`static/links/index.html` is the whole page (no libraries). Product images load from the Shopify CDN
(each product's first store image = the gift mockup), resized with `?width=360` (shelf) and `?width=720` (card).
`static/links/img/` still holds the logo, favicon and og image.

Source + builder on the box: `/workspace/links-vault/src/template.html` + `build.py` (reads the store's /products.json
so prices are always the store's prices). Skip intro for testing: `/links/?intro=0`.

## Add a product
In `index.html`, copy one `{ ... }` object in `PRODUCTS` and set name, sub, gift, price (the store price),
link (Shopify product URL), img (Shopify CDN image URL, no width param), shelf (Bundles | Planners | Holiday | Study | Faith).
Also add a line to the `<noscript>` list. Commit to `main`; the Hugo workflow redeploys in ~1 minute.

Note: when committing through the GitHub connector, do not put HTML entities like `&` in the file — the connector decodes them.
