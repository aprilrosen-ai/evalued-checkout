# EValued Checkout

A single-page bridge that sends shoppers from a product catalog link to the right Etsy listings.

It is one HTML file with no dependencies, no build step and no server code. Checkout and payment happen on Etsy.

Live at [checkout.evalued.net](https://checkout.evalued.net).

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

## Contributing

Bug reports and pull requests are welcome. For a bug, please include the link you used (without any private information) and what you expected to happen.

## License

Released under the [MIT License](LICENSE).

This is an independent project and is not affiliated with or endorsed by Etsy.
