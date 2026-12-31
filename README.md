# Algebra Worksheets

Generate printable algebra worksheets with answer keys.

[Open the worksheet studio](https://matthewdeanmartin.github.io/algebra_worksheets/) to generate substitution problems in your browser.
Choose a problem count, difficulty, and paper size, then select **Generate worksheet**.
**Print / Save PDF** prints all pages of the selected worksheet or answer key.
The seed printed on each page reproduces the problems in the studio with the same settings.

## Run the Python CLI from source

With Git and [uv](https://docs.astral.sh/uv/) installed, clone the repository and generate a 12-problem worksheet:

```bash
git clone https://github.com/matthewdeanmartin/algebra_worksheets.git
cd algebra_worksheets
uv run algebra_worksheets generate --count 12 --seed 42 --emit source -o out/practice
```

This writes the worksheet to `out/practice.tex` and its answer key to `out/practice_key.tex`.
Reuse the same seed and settings to reproduce them. The CLI and browser studio use different seed sequences.

## Contributing

See [CONTRIBUTING.md](docs/extending/CONTRIBUTING.md).

## License

MIT — see [LICENSE](LICENSE).

## Changelog

See [CHANGELOG.md](CHANGELOG.md).
