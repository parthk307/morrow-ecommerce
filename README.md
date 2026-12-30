# Morrow E-commerce

A lightweight, dependency-free storefront starter built with HTML, CSS and vanilla JavaScript. Morrow demonstrates a complete **front-end shopping flow** for a fictional homeware shop and provides an approachable starting point for learning, prototyping and experimenting with e-commerce interfaces.

![Morrow sample product photography](products.png)

*Illustrative product assets included with the demo. The current project is an early-stage prototype, not a production commerce platform.*

## Why Morrow?

Many commerce frameworks require a build pipeline, paid services or a backend before a developer can see a working storefront. Morrow starts with an ordinary HTML file, making it possible to study and customize the catalogue, cart and checkout without installing dependencies or creating an account.

## Current features

- Responsive product catalogue with six sample products
- Category filtering, text search and price/name sorting
- Product-detail dialogs and an add-to-bag interaction
- Persistent shopping bag using browser localStorage
- Quantity adjustment, removal and subtotal calculation
- Simulated checkout and confirmation (no real payments or orders)
- Local product imagery and no external runtime dependencies

## Getting started

Clone or download this repository:

```bash
git clone https://github.com/parthk307/morrow-ecommerce.git
cd morrow-ecommerce
python3 -m http.server 8000
```

Open `http://localhost:8000` in your browser. You can also open `index.html` directly. Running a local server is recommended for consistent storage behavior.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Layout, styles, sample catalogue and application logic |
| `products.png` | Generated product photography used by the demo |
| `smoke.test.cjs` | Dependency-free automated checks for the catalogue and bag |
| `ROADMAP.md` | Planned improvements and acceptance criteria |
| `CONTRIBUTING.md` | Guidelines for reporting issues and proposing improvements |
| `LICENSE` | MIT license for source code |

## Run tests

With Node.js 18 or later:

```bash
node --test smoke.test.cjs
```

The smoke tests execute the embedded JavaScript in a minimal simulated DOM and verify the basic catalogue, filtering, sorting, bag persistence and subtotal behavior. They do not replace real browser, accessibility or security testing.

## Customize the storefront

1. Edit the `products` array near the bottom of `index.html` to change names, prices, categories and descriptions.
2. Replace `products.png` with your own imagery and adjust the CSS background positions for each item.
3. Adjust the CSS variables for colors and update the title, brand and about section.
4. Use the simulated checkout only for testing; do not enter real personal details.

## Roadmap and limitations

This is currently a client-side learning project. There is no server-side inventory, user authentication, real checkout, order database or payment integration. See the [roadmap](ROADMAP.md) for proposed work. No verified download or dependency figures are claimed at this stage.

## Contributing

Ideas, bug reports, accessibility improvements and small, well-tested contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) before proposing a change.

## License

Source code is provided under the [MIT License](LICENSE). The product photography is illustrative generated imagery. Replace it with assets you have permission to use for a production store.
