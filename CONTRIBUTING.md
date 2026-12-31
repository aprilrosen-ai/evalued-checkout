# Contributing

Thank you for helping improve EValued Checkout. Bug reports, ideas and pull requests are welcome.

## Report a bug

Open an issue with:

- the link you used, without any private information
- what you expected and what happened
- your browser and device

## Make a change

1. Fork the repository and create a branch.
2. Make your change in `index.html`.
3. Run the tests with Node.js 20 or newer: `node --test`
4. Add a test if you changed how links are read.
5. Open a pull request that says what changed and why.

## Guidelines

- Keep it one file with no dependencies, so any seller can host it.
- Never add code that collects shopper data or payment details. Payment belongs on Etsy.
- Treat everything in the link as untrusted. Show it as text, never as HTML.
- Check that the page works on a phone.

By contributing, you agree that your work is released under the [MIT License](LICENSE).
