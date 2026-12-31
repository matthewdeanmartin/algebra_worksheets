# Algebra Worksheets

<!-- TODO (generated from template — delete this block once done)
  - [ ] Replace this description with a real one-paragraph summary
  - [ ] Update pyproject.toml [project] keywords with real search terms
  - [ ] Update pyproject.toml classifiers Development Status (3-Alpha → 4-Beta → 5-Production)
  - [ ] Update pyproject.toml description (shown on PyPI)
  - [ ] Add a PyPI badge: https://badge.fury.io/py/algebra_worksheets
  - [ ] Add a CI badge from your GitHub Actions build.yml
  - [ ] Fill in docs/overview/README.md with a real project overview
  - [ ] Add real subcommands to algebra_worksheets/cli.py and update scripts/basic_checks.sh
  - [ ] Register project on Read the Docs and point it at mkdocs.yml
  - [ ] Set up PyPI OIDC trusted publishing (no token needed) for publish_to_pypi.yml
  - [ ] Run `make pre-commit-install` to install git hooks
  - [ ] Run `make gha-upgrade` after first push to pin GHA action SHAs
  - [ ] Add project-specific words to private_dictionary.txt
  - [ ] Update SECURITY.md scope section with what's actually in scope for this project
  - [ ] Update CHANGELOG.md 0.1.0 entry with real release notes
-->

Generate printable algebra worksheets with answer keys.

[Open the worksheet studio](https://matthewdeanmartin.github.io/algebra_worksheets/) to generate substitution problems in your browser.
Choose a problem count, difficulty, and paper size, then select **Generate worksheet**.
**Print / Save PDF** prints all pages of the selected worksheet or answer key.
The seed printed on each page reproduces the problems in the studio with the same settings.
The Python CLI has its own seed sequence and supports LaTeX export.

## Installation

```bash
pipx install algebra_worksheets
```

Or with pip:

```bash
pip install algebra_worksheets
```

## Usage

```bash
algebra_worksheets generate --count 12 --seed 42 --emit source -o out/practice
```

## Contributing

See [CONTRIBUTING.md](docs/extending/CONTRIBUTING.md).

## License

MIT — see [LICENSE](LICENSE).

## Changelog

See [CHANGELOG.md](CHANGELOG.md).
