# EValued Checkout

**A simple checkout bridge for Etsy sellers. It takes shoppers from Facebook and Instagram Shops to the right Etsy listings.**

[![License: MIT](https://img.shields.io/badge/license-MIT-14213D)](LICENSE)
[![Tests](https://github.com/aprilrosen-ai/evalued-checkout/actions/workflows/test.yml/badge.svg)](https://github.com/aprilrosen-ai/evalued-checkout/actions/workflows/test.yml)
![Dependencies: none](https://img.shields.io/badge/dependencies-none-7D917A)

[Live page](https://checkout.evalued.net) · [Report a bug](https://github.com/aprilrosen-ai/evalued-checkout/issues) · [Contribute](CONTRIBUTING.md)

![The checkout page on a computer and a phone, showing two items and a coupon code](preview.png)

## Why it exists

Facebook and Instagram Shops can send a shopper to a checkout link with the products in it. Etsy sellers need somewhere for that link to land. This page reads the link and guides the shopper to the matching Etsy listings.

- **Simple to host:** one HTML file, with no build step, server or dependencies.
- **Safe by design:** no payment form or login. Payment happens on Etsy.
- **Works on phones:** the layout fits small screens.
- **Easy to adapt:** change the shop details and use it for your own Etsy shop.

## How it works

The page reads two values from the link:

| Parameter | Format | Example |
| --- | --- | --- |
| `products` | `etsy_<listing ID>:<quantity>`, separated by commas | `etsy_1234567890:1,etsy_9876543210:2` |
| `coupon` | Text (optional) | `SAVE10` |

Example link (the listing IDs are placeholders):

```
https://checkout.evalued.net/?products=etsy_1234567890:1,etsy_9876543210:2&coupon=SAVE10
```

What the shopper sees depends on the link:

- **One item, no coupon:** goes straight to that Etsy listing.
- **Several items, or any coupon:** shows a page with a button for each listing, its quantity, and the coupon code.
- **No valid items:** goes to the Etsy shop.

Listing IDs must be 6 to 14 digits after `etsy_`. Anything else is ignored. A missing or unreadable quantity counts as 1.

## Use it for your own shop

1. Fork or copy this repository.
2. In `index.html`, change the `SHOP` address to your Etsy shop.
3. In the same file, replace the EValued name, page title, tagline, colors, email address and shop link with your own.
4. Put your own domain in `CNAME`, or delete that file if you don't have one.
5. Publish the files with GitHub Pages or any static web host.

To try it on your computer, open `index.html` in a browser and add `?products=etsy_<listing ID>:1` to the end of the address.

## Limitations

- It does not add items to the Etsy cart. The shopper does that on each listing.
- Quantities are shown for reference and are not passed to Etsy.
- Coupon codes are displayed, not applied. The shopper enters the code at Etsy checkout.
- It does not check whether a listing is active or in stock.

## Tests

The tests run the real code from `index.html`. With Node.js 20 or newer:

```
node --test
```

## Project status

This is a young project, first published in December 2026 and used by the [EValued shop](https://www.etsy.com/shop/EValued). The goal is a checkout page that any small Etsy seller can set up without a developer.

Planned next:

- [ ] Move the shop name, colors and links into one settings block
- [ ] Show product names in place of "Item 1" and "Item 2"
- [ ] Improve accessibility and add more languages

## Contributing

Bug reports, ideas and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). For security problems, see [SECURITY.md](SECURITY.md).

## License

Released under the [MIT License](LICENSE).

This is an independent project and is not affiliated with or endorsed by Etsy.
