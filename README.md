# ByteScope

**Small tools. Clearer workflows.**

ByteScope is a lightweight, browser-based developer toolkit. It brings common text and data utilities into one clean interface without sending user input to a server.

## Features

- JSON formatting and syntax validation
- Base64 encoding and decoding
- URL component encoding and decoding
- Text statistics (characters, words, lines and UTF-8 bytes)
- SHA-256 hashing using the Web Crypto API
- Responsive interface and clipboard copy
- No backend, build step, dependencies or tracking

## Run locally

1. Clone this repository.
2. Open `index.html` in a modern browser.
3. Start using the tools.

For best results with browser security APIs, serve the folder through a local development server (for example, VS Code Live Server).

## Privacy

All processing is performed in the browser. ByteScope does not transmit, collect or persist the text entered into its tools. Avoid treating browser-only utilities as a substitute for a reviewed security workflow.

## Project structure

```text
bytescope/
├── index.html
├── src/
│   ├── app.js
│   └── styles.css
├── README.md
├── CONTRIBUTING.md
└── LICENSE
```

## Roadmap

- [ ] Add a CSV preview utility
- [ ] Add a color contrast checker
- [ ] Add unit tests
- [ ] Add keyboard shortcuts
- [ ] Improve accessibility and localization

## Contributing

Issues, bug reports and focused pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE).
